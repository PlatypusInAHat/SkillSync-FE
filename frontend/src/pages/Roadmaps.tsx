import React, { useEffect, useState } from 'react'
import { Row, Col, Card, Button, Spin, Alert, Empty, Tag, Modal, Typography, Space, message, List } from 'antd'
import { BookOutlined, CheckCircleOutlined, ArrowRightOutlined } from '@ant-design/icons'
import { useNavigate } from 'react-router-dom'
import api from '../services/api'

const { Title, Paragraph, Text } = Typography

type Roadmap = {
  roadmap_id: string
  title: string
  description?: string
  category?: string
  image_url?: string
  status?: string
}

type Module = {
  module_id: string
  title: string
  description?: string
  content?: string
  order_index: number
  estimated_hours?: number
}

const Roadmaps: React.FC = () => {
  const navigate = useNavigate()
  const [items, setItems] = useState<Roadmap[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [selectedRoadmap, setSelectedRoadmap] = useState<Roadmap | null>(null)
  const [modules, setModules] = useState<Module[]>([])
  const [modalVisible, setModalVisible] = useState(false)

  useEffect(() => {
    loadRoadmaps()
  }, [])

  const loadRoadmaps = () => {
    setLoading(true)
    api
      .get('/api/roadmaps')
      .then((res) => {
        const data = res.data?.data || res.data || []
        setItems(Array.isArray(data) ? data : [])
      })
      .catch((err) => {
        setError(err.message || 'Failed to load roadmaps')
        setItems([])
      })
      .finally(() => setLoading(false))
  }

  const handleViewDetails = async (roadmap: Roadmap) => {
    try {
      setSelectedRoadmap(roadmap)

      // Fetch modules
      const modulesRes = await api.get(`/api/roadmaps/${roadmap.roadmap_id}/modules`)
      const modulesData = modulesRes.data?.data || modulesRes.data || []
      setModules(Array.isArray(modulesData) ? modulesData.sort((a: Module, b: Module) => a.order_index - b.order_index) : [])

      setModalVisible(true)
    } catch (err: any) {
      message.error('Failed to load roadmap details')
    }
  }

  const handleEnroll = async (roadmapId: string) => {
    try {
      await api.post(`/api/roadmaps/${roadmapId}/enroll`)
      message.success('Successfully enrolled in roadmap!')
      setModalVisible(false)
    } catch (err: any) {
      message.error(err.response?.data?.error || 'Failed to enroll')
    }
  }

  if (loading) return <Spin size="large" style={{ display: 'block', margin: '48px auto' }} />
  if (error) return <Alert type="error" message={error} showIcon style={{ marginBottom: 16 }} />

  return (
    <div>
      <div style={{
        padding: '48px 50px 32px',
        background: 'linear-gradient(180deg, #fafafa 0%, #ffffff 100%)',
        borderBottom: '1px solid #e2e8f0'
      }}>
        <Title level={2} style={{
          fontSize: '42px',
          fontWeight: 800,
          background: 'linear-gradient(135deg, #667eea, #764ba2)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          backgroundClip: 'text',
          fontFamily: 'Poppins, sans-serif',
          marginBottom: '12px'
        }}>Learning Roadmaps</Title>
        <Paragraph style={{
          fontSize: '17px',
          color: '#718096',
          marginBottom: 0
        }}>Choose your learning path and start your journey</Paragraph>
      </div>

      <div style={{ padding: '40px 50px' }}>

        {items.length === 0 ? (
          <Empty description="No roadmaps available" />
        ) : (
          <Row gutter={[16, 16]}>
            {items.map((item) => (
              <Col xs={24} sm={12} lg={8} key={item.roadmap_id}>
                <Card
                  hoverable
                  cover={
                    item.image_url ? (
                      <div style={{ position: 'relative', overflow: 'hidden', height: 220 }}>
                        <img
                          alt={item.title}
                          src={item.image_url}
                          style={{ height: '100%', objectFit: 'cover', width: '100%', transition: 'transform 0.4s ease' }}
                          onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.1)'}
                          onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
                          onError={(e) => {
                            e.currentTarget.style.display = 'none'
                            e.currentTarget.parentElement!.innerHTML = `<div style="height: 220px; background: linear-gradient(135deg, #667eea, #764ba2); display: flex; align-items: center; justify-content: center;"><span style="font-size: 64px;">📚</span></div>`
                          }}
                        />
                        <div style={{
                          position: 'absolute',
                          bottom: 0,
                          left: 0,
                          right: 0,
                          height: '50%',
                          background: 'linear-gradient(to top, rgba(0,0,0,0.6), transparent)',
                          pointerEvents: 'none'
                        }} />
                      </div>
                    ) : (
                      <div style={{
                        height: 220,
                        background: 'linear-gradient(135deg, #667eea, #764ba2)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center'
                      }}>
                        <BookOutlined style={{ fontSize: 64, color: 'white' }} />
                      </div>
                    )
                  }
                  style={{
                    borderRadius: '16px',
                    overflow: 'hidden',
                    border: '1px solid #e2e8f0',
                    transition: 'all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
                    height: '100%'
                  }}
                  bodyStyle={{ padding: '20px' }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = 'translateY(-8px)'
                    e.currentTarget.style.boxShadow = '0 12px 40px rgba(102, 126, 234, 0.25)'
                    e.currentTarget.style.borderColor = '#667eea'
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = 'translateY(0)'
                    e.currentTarget.style.boxShadow = 'none'
                    e.currentTarget.style.borderColor = '#e2e8f0'
                  }}
                  actions={[
                    <Button
                      type="link"
                      onClick={() => handleViewDetails(item)}
                      style={{
                        color: '#667eea',
                        fontWeight: 600,
                        fontSize: '15px'
                      }}
                    >View Details →</Button>,
                  ]}
                >
                  <Card.Meta
                    title={<span style={{
                      fontSize: '18px',
                      fontWeight: 700,
                      color: '#2d3748',
                      fontFamily: 'Poppins, sans-serif'
                    }}>{item.title}</span>}
                    description={
                      <Space direction="vertical" style={{ width: '100%' }} size="small">
                        <div style={{
                          color: '#718096',
                          fontSize: '14px',
                          lineHeight: 1.6,
                          display: '-webkit-box',
                          WebkitLineClamp: 2,
                          WebkitBoxOrient: 'vertical',
                          overflow: 'hidden'
                        }}>{item.description || 'No description available'}</div>
                        <div>
                          {item.category && <Tag color="blue" style={{
                            borderRadius: '6px',
                            padding: '2px 10px',
                            fontSize: '12px',
                            fontWeight: 600
                          }}>{item.category}</Tag>}
                          {item.status === 'published' && <Tag color="green" style={{
                            borderRadius: '6px',
                            padding: '2px 10px',
                            fontSize: '12px',
                            fontWeight: 600
                          }}>Published</Tag>}
                        </div>
                      </Space>
                    }
                  />
                </Card>
              </Col>
            ))}
          </Row>
        )}
      </div>

      <Modal
        title={
          <Space>
            <BookOutlined />
            <span>{selectedRoadmap?.title}</span>
            {selectedRoadmap?.category && <Tag color="blue">{selectedRoadmap.category}</Tag>}
          </Space>
        }
        open={modalVisible}
        onCancel={() => setModalVisible(false)}
        footer={[
          <Button key="cancel" onClick={() => setModalVisible(false)}>
            Đóng
          </Button>,
          <Button
            key="enroll"
            type="primary"
            icon={<CheckCircleOutlined />}
            onClick={() => selectedRoadmap && handleEnroll(selectedRoadmap.roadmap_id)}
          >
            Đăng ký học
          </Button>,
        ]}
        width={800}
      >
        {selectedRoadmap && (
          <Space direction="vertical" style={{ width: '100%' }} size="large">
            <Paragraph style={{ fontSize: 15 }}>{selectedRoadmap.description}</Paragraph>

            <div>
              <Title level={4}>📚 Danh sách bài học ({modules.length} bài)</Title>

              {modules.length === 0 ? (
                <Empty description="Chưa có bài học nào" />
              ) : (
                <List
                  dataSource={modules}
                  renderItem={(module, index) => (
                    <List.Item
                      key={module.module_id}
                      style={{
                        padding: '16px',
                        border: '1px solid #f0f0f0',
                        borderRadius: 8,
                        marginBottom: 12,
                        cursor: 'pointer',
                        transition: 'all 0.3s',
                        background: '#fafafa'
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.background = '#e6f7ff'
                        e.currentTarget.style.borderColor = '#1890ff'
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.background = '#fafafa'
                        e.currentTarget.style.borderColor = '#f0f0f0'
                      }}
                      onClick={() => navigate(`/roadmaps/${selectedRoadmap.roadmap_id}/modules/${module.module_id}`)}
                    >
                      <List.Item.Meta
                        avatar={
                          <div style={{
                            width: 40,
                            height: 40,
                            borderRadius: '50%',
                            background: '#1890ff',
                            color: 'white',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            fontWeight: 'bold',
                            fontSize: 16
                          }}>
                            {index + 1}
                          </div>
                        }
                        title={
                          <Space>
                            <Text strong style={{ fontSize: 15 }}>{module.title}</Text>
                            {module.estimated_hours && (
                              <Tag color="purple">⏱️ {module.estimated_hours}h</Tag>
                            )}
                          </Space>
                        }
                        description={
                          <Text style={{ fontSize: 14 }}>
                            {module.description || 'Nội dung chi tiết của bài học'}
                          </Text>
                        }
                      />
                      <Button type="link" icon={<ArrowRightOutlined />}>
                        Học ngay
                      </Button>
                    </List.Item>
                  )}
                />
              )}
            </div>
          </Space>
        )}
      </Modal>
    </div>
  )
}

export default Roadmaps
