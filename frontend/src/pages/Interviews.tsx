import React, { useEffect, useState } from 'react'
import { Row, Col, Card, Button, Modal, Form, Input, Select, message, Typography, Tag, Progress } from 'antd'
import { RobotOutlined, UserOutlined, PlayCircleOutlined, TrophyOutlined, ClockCircleOutlined, ThunderboltOutlined, StarFilled, CheckCircleOutlined } from '@ant-design/icons'
import api from '../services/api'

const { Title, Text, Paragraph } = Typography

type InterviewSession = {
  session_id: string
  session_name: string
  interview_type: string
  score?: number
  created_at: string
}

// Interview types with details
const interviewTypes = [
  {
    key: 'behavioral',
    title: 'Behavioral Interview',
    description: 'Practice answering questions about your experience, teamwork, and problem-solving skills',
    icon: <UserOutlined style={{ fontSize: '32px' }} />,
    color: '#8b5cf6',
    gradient: 'linear-gradient(135deg, #8b5cf6 0%, #6366f1 100%)',
    duration: '30 mins',
    questions: 10
  },
  {
    key: 'technical',
    title: 'Technical Interview',
    description: 'Test your coding knowledge with JavaScript, React, Node.js and more',
    icon: <ThunderboltOutlined style={{ fontSize: '32px' }} />,
    color: '#06b6d4',
    gradient: 'linear-gradient(135deg, #06b6d4 0%, #0891b2 100%)',
    duration: '45 mins',
    questions: 15
  },
  {
    key: 'system_design',
    title: 'System Design',
    description: 'Learn to design scalable systems and explain your architecture decisions',
    icon: <RobotOutlined style={{ fontSize: '32px' }} />,
    color: '#10b981',
    gradient: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
    duration: '60 mins',
    questions: 5
  }
]

// Sample past sessions
const sampleSessions = [
  {
    session_id: '1',
    session_name: 'Frontend Developer Practice',
    interview_type: 'technical',
    score: 85,
    created_at: '2024-12-10T10:00:00Z'
  },
  {
    session_id: '2',
    session_name: 'Behavioral Prep - Google',
    interview_type: 'behavioral',
    score: 92,
    created_at: '2024-12-08T14:30:00Z'
  },
  {
    session_id: '3',
    session_name: 'System Design - E-commerce',
    interview_type: 'system_design',
    score: 78,
    created_at: '2024-12-05T09:00:00Z'
  }
]

const Interviews: React.FC = () => {
  const [items, setItems] = useState<InterviewSession[]>([])
  const [loading, setLoading] = useState(false)
  const [modalVisible, setModalVisible] = useState(false)
  const [selectedType, setSelectedType] = useState<string | null>(null)
  const [form] = Form.useForm()

  const fetchInterviews = async () => {
    setLoading(true)
    try {
      const res = await api.get('/api/interviews/sessions')
      const data = res.data?.data || res.data || []
      setItems(Array.isArray(data) ? data : sampleSessions)
    } catch {
      setItems(sampleSessions)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchInterviews()
  }, [])

  const onCreate = async (values: any) => {
    try {
      await api.post('/api/interviews/sessions', values)
      message.success('Interview session created!')
      setModalVisible(false)
      form.resetFields()
      fetchInterviews()
    } catch (err: any) {
      message.error(err.response?.data?.error || 'Failed to create session')
    }
  }

  const getScoreColor = (score: number) => {
    if (score >= 90) return '#10b981'
    if (score >= 70) return '#f59e0b'
    return '#ef4444'
  }

  const allSessions = items.length > 0 ? items : sampleSessions

  return (
    <div style={{ background: '#f8fafc', minHeight: '100vh' }}>
      {/* Hero Section */}
      <div style={{
        background: 'linear-gradient(135deg, #1e1b4b 0%, #312e81 50%, #4338ca 100%)',
        padding: '48px 50px 80px',
        color: 'white',
        position: 'relative',
        overflow: 'hidden'
      }}>
        {/* Background decoration */}
        <div style={{
          position: 'absolute',
          top: '-50%',
          right: '-10%',
          width: '600px',
          height: '600px',
          background: 'radial-gradient(circle, rgba(139, 92, 246, 0.3) 0%, transparent 70%)',
          borderRadius: '50%'
        }} />

        <div style={{ maxWidth: '1200px', margin: '0 auto', position: 'relative' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '16px' }}>
            <RobotOutlined style={{ fontSize: '48px', color: '#a78bfa' }} />
            <div>
              <Title level={1} style={{
                color: 'white',
                margin: 0,
                fontFamily: 'Poppins, sans-serif',
                fontWeight: 700
              }}>
                AI Interview Practice
              </Title>
            </div>
          </div>

          <Paragraph style={{
            color: 'rgba(255,255,255,0.85)',
            fontSize: '18px',
            maxWidth: '600px',
            marginBottom: '32px'
          }}>
            Practice with our AI interviewer to prepare for your dream job. Get instant feedback and improve your interview skills.
          </Paragraph>

          {/* Stats */}
          <Row gutter={24}>
            <Col>
              <div style={{
                background: 'rgba(255,255,255,0.1)',
                backdropFilter: 'blur(10px)',
                borderRadius: '12px',
                padding: '16px 24px',
                display: 'flex',
                alignItems: 'center',
                gap: '12px'
              }}>
                <PlayCircleOutlined style={{ fontSize: '28px' }} />
                <div>
                  <div style={{ fontSize: '24px', fontWeight: 700 }}>{allSessions.length}</div>
                  <div style={{ fontSize: '13px', opacity: 0.9 }}>Sessions</div>
                </div>
              </div>
            </Col>
            <Col>
              <div style={{
                background: 'rgba(255,255,255,0.1)',
                backdropFilter: 'blur(10px)',
                borderRadius: '12px',
                padding: '16px 24px',
                display: 'flex',
                alignItems: 'center',
                gap: '12px'
              }}>
                <TrophyOutlined style={{ fontSize: '28px', color: '#fbbf24' }} />
                <div>
                  <div style={{ fontSize: '24px', fontWeight: 700 }}>
                    {Math.round(allSessions.reduce((acc, s) => acc + (s.score || 0), 0) / allSessions.length)}%
                  </div>
                  <div style={{ fontSize: '13px', opacity: 0.9 }}>Avg Score</div>
                </div>
              </div>
            </Col>
          </Row>
        </div>
      </div>

      {/* Main Content */}
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 50px' }}>
        {/* Interview Types */}
        <div style={{
          background: 'white',
          borderRadius: '16px',
          padding: '24px',
          marginTop: '-40px',
          boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
          marginBottom: '32px'
        }}>
          <Title level={4} style={{ marginBottom: '20px' }}>Choose Interview Type</Title>
          <Row gutter={[16, 16]}>
            {interviewTypes.map(type => (
              <Col xs={24} md={8} key={type.key}>
                <Card
                  hoverable
                  onClick={() => {
                    setSelectedType(type.key)
                    setModalVisible(true)
                    form.setFieldsValue({ interview_type: type.key })
                  }}
                  style={{
                    borderRadius: '12px',
                    border: selectedType === type.key ? `2px solid ${type.color}` : '1px solid #e5e7eb',
                    transition: 'all 0.3s ease',
                    cursor: 'pointer'
                  }}
                  bodyStyle={{ padding: '20px' }}
                >
                  <div style={{
                    width: '56px',
                    height: '56px',
                    borderRadius: '12px',
                    background: type.gradient,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'white',
                    marginBottom: '16px'
                  }}>
                    {type.icon}
                  </div>
                  <Title level={5} style={{ marginBottom: '8px' }}>{type.title}</Title>
                  <Text style={{ color: '#6b7280', fontSize: '13px', display: 'block', marginBottom: '12px' }}>
                    {type.description}
                  </Text>
                  <div style={{ display: 'flex', gap: '16px' }}>
                    <Text style={{ fontSize: '12px', color: '#9ca3af' }}>
                      <ClockCircleOutlined /> {type.duration}
                    </Text>
                    <Text style={{ fontSize: '12px', color: '#9ca3af' }}>
                      📝 {type.questions} questions
                    </Text>
                  </div>
                </Card>
              </Col>
            ))}
          </Row>
        </div>

        {/* Past Sessions */}
        <div style={{ marginBottom: '48px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
            <Title level={4} style={{ margin: 0 }}>Recent Sessions</Title>
            <Button
              type="primary"
              icon={<PlayCircleOutlined />}
              onClick={() => setModalVisible(true)}
              style={{
                background: 'linear-gradient(135deg, #8b5cf6 0%, #6366f1 100%)',
                border: 'none',
                borderRadius: '8px',
                height: '40px'
              }}
            >
              Start New Session
            </Button>
          </div>

          <Row gutter={[16, 16]}>
            {allSessions.map(session => {
              const typeInfo = interviewTypes.find(t => t.key === session.interview_type) || interviewTypes[0]
              return (
                <Col xs={24} md={8} key={session.session_id}>
                  <Card
                    hoverable
                    style={{
                      borderRadius: '12px',
                      border: 'none',
                      boxShadow: '0 2px 8px rgba(0,0,0,0.06)'
                    }}
                    bodyStyle={{ padding: '20px' }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '12px' }}>
                      <Tag style={{
                        background: `${typeInfo.color}15`,
                        color: typeInfo.color,
                        border: 'none',
                        borderRadius: '6px',
                        fontWeight: 600
                      }}>
                        {typeInfo.title}
                      </Tag>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                        <StarFilled style={{ color: '#fbbf24', fontSize: '14px' }} />
                        <Text strong style={{ color: getScoreColor(session.score || 0) }}>
                          {session.score}%
                        </Text>
                      </div>
                    </div>

                    <Title level={5} style={{ marginBottom: '8px' }}>{session.session_name}</Title>
                    <Text style={{ color: '#6b7280', fontSize: '13px' }}>
                      {new Date(session.created_at).toLocaleDateString('vi-VN', {
                        year: 'numeric',
                        month: 'short',
                        day: 'numeric'
                      })}
                    </Text>

                    <Progress
                      percent={session.score || 0}
                      showInfo={false}
                      strokeColor={getScoreColor(session.score || 0)}
                      style={{ marginTop: '12px' }}
                    />

                    <Button
                      type="link"
                      style={{ padding: 0, marginTop: '12px', color: typeInfo.color }}
                    >
                      View Details →
                    </Button>
                  </Card>
                </Col>
              )
            })}
          </Row>
        </div>

        {/* Features */}
        <div style={{
          background: 'linear-gradient(135deg, #1e1b4b 0%, #312e81 100%)',
          borderRadius: '16px',
          padding: '40px',
          marginBottom: '48px',
          color: 'white'
        }}>
          <Row gutter={[32, 32]} align="middle">
            <Col xs={24} md={12}>
              <Title level={3} style={{ color: 'white', marginBottom: '16px' }}>
                Why Practice with AI?
              </Title>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                {[
                  'Unlimited practice sessions anytime',
                  'Instant feedback on your answers',
                  'No scheduling needed - practice 24/7',
                  'Track your progress over time',
                  'Personalized improvement suggestions'
                ].map((item, i) => (
                  <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <CheckCircleOutlined style={{ color: '#34d399', fontSize: '18px' }} />
                    <Text style={{ color: 'rgba(255,255,255,0.9)', fontSize: '15px' }}>{item}</Text>
                  </div>
                ))}
              </div>
            </Col>
            <Col xs={24} md={12} style={{ textAlign: 'center' }}>
              <RobotOutlined style={{ fontSize: '120px', color: 'rgba(167, 139, 250, 0.5)' }} />
            </Col>
          </Row>
        </div>
      </div>

      {/* Create Session Modal */}
      <Modal
        title={<><RobotOutlined style={{ marginRight: '8px', color: '#8b5cf6' }} /> Start Interview Session</>}
        open={modalVisible}
        onCancel={() => {
          setModalVisible(false)
          setSelectedType(null)
          form.resetFields()
        }}
        footer={null}
        width={500}
      >
        <Form form={form} layout="vertical" onFinish={onCreate}>
          <Form.Item
            label="Session Name"
            name="session_name"
            rules={[{ required: true, message: 'Please enter session name' }]}
          >
            <Input
              placeholder="e.g., Frontend Developer Interview Prep"
              size="large"
            />
          </Form.Item>

          <Form.Item
            label="Interview Type"
            name="interview_type"
            rules={[{ required: true, message: 'Please select type' }]}
          >
            <Select size="large" placeholder="Select interview type">
              {interviewTypes.map(type => (
                <Select.Option key={type.key} value={type.key}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <span style={{ color: type.color }}>{type.icon}</span>
                    {type.title}
                  </div>
                </Select.Option>
              ))}
            </Select>
          </Form.Item>

          <div style={{ display: 'flex', gap: '12px', justifyContent: 'flex-end' }}>
            <Button onClick={() => setModalVisible(false)}>Cancel</Button>
            <Button
              type="primary"
              htmlType="submit"
              style={{
                background: 'linear-gradient(135deg, #8b5cf6 0%, #6366f1 100%)',
                border: 'none'
              }}
            >
              Start Interview
            </Button>
          </div>
        </Form>
      </Modal>
    </div>
  )
}

export default Interviews
