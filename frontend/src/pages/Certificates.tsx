import React, { useEffect, useState } from 'react'
import { Row, Col, Card, Button, Spin, Alert, Typography, Tabs } from 'antd'
import { TrophyOutlined, DownloadOutlined, SafetyCertificateOutlined, StarFilled, CheckCircleOutlined, ClockCircleOutlined } from '@ant-design/icons'
import api from '../services/api'

const { Title, Text } = Typography

type Certificate = {
  certificate_id: string
  certificate_name: string
  issue_date: string
  pdf_url?: string
  roadmap_id?: string
}

// Sample certificates for display
const sampleCertificates = [
  {
    certificate_id: 'sample-1',
    certificate_name: 'Web Development Fundamentals',
    issue_date: '2024-01-15',
    category: 'Development',
    color: '#4f46e5',
    gradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
  },
  {
    certificate_id: 'sample-2',
    certificate_name: 'React.js Mastery',
    issue_date: '2024-02-20',
    category: 'Frontend',
    color: '#0891b2',
    gradient: 'linear-gradient(135deg, #06b6d4 0%, #0284c7 100%)'
  },
  {
    certificate_id: 'sample-3',
    certificate_name: 'Node.js Backend Development',
    issue_date: '2024-03-10',
    category: 'Backend',
    color: '#059669',
    gradient: 'linear-gradient(135deg, #10b981 0%, #059669 100%)'
  },
  {
    certificate_id: 'sample-4',
    certificate_name: 'Python for Data Science',
    issue_date: '2024-04-05',
    category: 'Data Science',
    color: '#7c3aed',
    gradient: 'linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%)'
  },
  {
    certificate_id: 'sample-5',
    certificate_name: 'Machine Learning Basics',
    issue_date: '2024-05-18',
    category: 'AI/ML',
    color: '#db2777',
    gradient: 'linear-gradient(135deg, #ec4899 0%, #db2777 100%)'
  },
  {
    certificate_id: 'sample-6',
    certificate_name: 'AWS Cloud Practitioner',
    issue_date: '2024-06-22',
    category: 'Cloud',
    color: '#ea580c',
    gradient: 'linear-gradient(135deg, #f97316 0%, #ea580c 100%)'
  }
]

const Certificates: React.FC = () => {
  const [items, setItems] = useState<Certificate[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [activeTab, setActiveTab] = useState('earned')

  useEffect(() => {
    loadCertificates()
  }, [])

  const loadCertificates = () => {
    setLoading(true)
    api
      .get('/api/certificates')
      .then((res) => {
        const data = res.data?.data || res.data || []
        setItems(Array.isArray(data) ? data : [])
      })
      .catch((err) => {
        setError(err.response?.data?.error || 'Failed to load certificates')
        setItems([])
      })
      .finally(() => setLoading(false))
  }

  if (loading) return <Spin size="large" style={{ display: 'block', margin: '48px auto' }} />
  if (error) return <Alert type="error" message={error} showIcon style={{ marginBottom: 16 }} />

  return (
    <div style={{ background: '#f8fafc', minHeight: '100vh' }}>
      {/* Hero Header */}
      <div style={{
        background: 'linear-gradient(135deg, #1e3a5f 0%, #0f172a 100%)',
        padding: '48px 50px 80px',
        color: 'white'
      }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '16px' }}>
            <SafetyCertificateOutlined style={{ fontSize: '40px', color: '#fbbf24' }} />
            <Title level={1} style={{
              color: 'white',
              margin: 0,
              fontFamily: 'Poppins, sans-serif',
              fontWeight: 700
            }}>
              My Certificates
            </Title>
          </div>
          <Text style={{
            color: 'rgba(255,255,255,0.8)',
            fontSize: '18px',
            display: 'block',
            marginBottom: '32px',
            maxWidth: '600px'
          }}>
            Your achievements and completed learning paths. Each certificate represents your dedication to learning.
          </Text>

          {/* Stats */}
          <Row gutter={24}>
            <Col>
              <div style={{
                background: 'rgba(255,255,255,0.1)',
                backdropFilter: 'blur(10px)',
                borderRadius: '12px',
                padding: '20px 28px',
                display: 'flex',
                alignItems: 'center',
                gap: '16px'
              }}>
                <TrophyOutlined style={{ fontSize: '32px', color: '#fbbf24' }} />
                <div>
                  <div style={{ fontSize: '28px', fontWeight: 700 }}>{items.length + sampleCertificates.length}</div>
                  <div style={{ fontSize: '13px', opacity: 0.9 }}>Total Earned</div>
                </div>
              </div>
            </Col>
            <Col>
              <div style={{
                background: 'rgba(255,255,255,0.1)',
                backdropFilter: 'blur(10px)',
                borderRadius: '12px',
                padding: '20px 28px',
                display: 'flex',
                alignItems: 'center',
                gap: '16px'
              }}>
                <CheckCircleOutlined style={{ fontSize: '32px', color: '#34d399' }} />
                <div>
                  <div style={{ fontSize: '28px', fontWeight: 700 }}>12</div>
                  <div style={{ fontSize: '13px', opacity: 0.9 }}>Courses Completed</div>
                </div>
              </div>
            </Col>
            <Col>
              <div style={{
                background: 'rgba(255,255,255,0.1)',
                backdropFilter: 'blur(10px)',
                borderRadius: '12px',
                padding: '20px 28px',
                display: 'flex',
                alignItems: 'center',
                gap: '16px'
              }}>
                <ClockCircleOutlined style={{ fontSize: '32px', color: '#60a5fa' }} />
                <div>
                  <div style={{ fontSize: '28px', fontWeight: 700 }}>156h</div>
                  <div style={{ fontSize: '13px', opacity: 0.9 }}>Learning Time</div>
                </div>
              </div>
            </Col>
          </Row>
        </div>
      </div>

      {/* Main Content */}
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 50px' }}>
        {/* Tab Bar */}
        <div style={{
          background: 'white',
          borderRadius: '16px',
          padding: '8px 24px',
          marginTop: '-32px',
          boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
          marginBottom: '32px'
        }}>
          <Tabs
            activeKey={activeTab}
            onChange={setActiveTab}
            items={[
              { key: 'earned', label: `🏆 Earned Certificates (${sampleCertificates.length})` },
              { key: 'available', label: '📜 Available Certificates' }
            ]}
          />
        </div>

        {/* Certificates Grid */}
        <Row gutter={[24, 24]} style={{ paddingBottom: '48px' }}>
          {sampleCertificates.map((cert, index) => (
            <Col xs={24} sm={12} lg={8} key={cert.certificate_id}>
              <Card
                hoverable
                style={{
                  borderRadius: '16px',
                  border: 'none',
                  overflow: 'hidden',
                  boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
                  transition: 'all 0.3s ease'
                }}
                bodyStyle={{ padding: 0 }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-8px)'
                  e.currentTarget.style.boxShadow = '0 12px 30px rgba(0,0,0,0.15)'
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)'
                  e.currentTarget.style.boxShadow = '0 4px 12px rgba(0,0,0,0.1)'
                }}
              >
                {/* Certificate Preview */}
                <div style={{
                  background: cert.gradient,
                  padding: '32px 24px',
                  textAlign: 'center',
                  position: 'relative'
                }}>
                  {/* Decorative elements */}
                  <div style={{
                    position: 'absolute',
                    top: '12px',
                    left: '12px',
                    right: '12px',
                    bottom: '12px',
                    border: '2px solid rgba(255,255,255,0.2)',
                    borderRadius: '8px',
                    pointerEvents: 'none'
                  }} />

                  <TrophyOutlined style={{
                    fontSize: '48px',
                    color: '#fbbf24',
                    filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.2))'
                  }} />

                  <div style={{ marginTop: '16px' }}>
                    <Text style={{
                      color: 'rgba(255,255,255,0.7)',
                      fontSize: '11px',
                      textTransform: 'uppercase',
                      letterSpacing: '2px'
                    }}>
                      Certificate of Completion
                    </Text>
                  </div>

                  <Title level={4} style={{
                    color: 'white',
                    margin: '12px 0 8px',
                    fontWeight: 600
                  }}>
                    {cert.certificate_name}
                  </Title>

                  <div style={{ display: 'flex', justifyContent: 'center', gap: '4px' }}>
                    {[1, 2, 3, 4, 5].map(i => (
                      <StarFilled key={i} style={{ color: '#fbbf24', fontSize: '14px' }} />
                    ))}
                  </div>
                </div>

                {/* Certificate Info */}
                <div style={{ padding: '20px 24px' }}>
                  <div style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    marginBottom: '16px'
                  }}>
                    <div>
                      <Text style={{ color: '#6b7280', fontSize: '12px' }}>Category</Text>
                      <div style={{
                        color: cert.color,
                        fontWeight: 600,
                        fontSize: '14px'
                      }}>
                        {cert.category}
                      </div>
                    </div>
                    <div style={{ textAlign: 'right' }}>
                      <Text style={{ color: '#6b7280', fontSize: '12px' }}>Issued</Text>
                      <div style={{ fontWeight: 600, fontSize: '14px', color: '#374151' }}>
                        {new Date(cert.issue_date).toLocaleDateString('vi-VN')}
                      </div>
                    </div>
                  </div>

                  <Button
                    type="primary"
                    icon={<DownloadOutlined />}
                    block
                    style={{
                      background: cert.gradient,
                      border: 'none',
                      borderRadius: '8px',
                      height: '40px',
                      fontWeight: 600
                    }}
                  >
                    Download PDF
                  </Button>
                </div>
              </Card>
            </Col>
          ))}
        </Row>

        {/* Empty State for API certificates */}
        {items.length === 0 && activeTab === 'earned' && (
          <div style={{
            textAlign: 'center',
            padding: '48px',
            background: 'white',
            borderRadius: '16px',
            marginBottom: '48px'
          }}>
            <SafetyCertificateOutlined style={{ fontSize: '64px', color: '#d1d5db', marginBottom: '16px' }} />
            <Title level={4} style={{ color: '#6b7280' }}>Complete more courses to earn certificates!</Title>
            <Text style={{ color: '#9ca3af' }}>
              Each completed roadmap will reward you with a certificate of achievement.
            </Text>
          </div>
        )}
      </div>
    </div>
  )
}

export default Certificates
