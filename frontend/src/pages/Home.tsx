import React, { useEffect, useState } from 'react'
import { Row, Col, Card, Button, Typography, Space, Tabs } from 'antd'
import { BookOutlined, ReadOutlined, TeamOutlined, SafetyCertificateOutlined, RocketOutlined, ClockCircleOutlined, StarFilled, UserOutlined } from '@ant-design/icons'
import { useNavigate } from 'react-router-dom'
import api from '../services/api'

const { Title, Paragraph, Text } = Typography

const Home: React.FC = () => {
  const navigate = useNavigate()
  const [stats, setStats] = useState({
    roadmaps: 0,
    certificates: 0,
    exercises: 0
  })
  const [activeCategory, setActiveCategory] = useState('all')

  useEffect(() => {
    Promise.all([
      api.get('/api/roadmaps').catch(() => ({ data: { data: [] } })),
      api.get('/api/certificates').catch(() => ({ data: { data: [] } })),
      api.get('/api/exercises').catch(() => ({ data: { data: [] } }))
    ]).then(([roadmaps, certs, exercises]) => {
      setStats({
        roadmaps: (roadmaps.data?.data || roadmaps.data || []).length,
        certificates: (certs.data?.data || certs.data || []).length,
        exercises: (exercises.data?.data || exercises.data || []).length
      })
    })
  }, [])

  const categories = [
    { key: 'all', label: 'All Courses' },
    { key: 'web', label: 'Web Development' },
    { key: 'data', label: 'Data Science' },
    { key: 'ai', label: 'AI & Machine Learning' },
    { key: 'mobile', label: 'Mobile Development' },
    { key: 'design', label: 'Design' }
  ]

  const trendingCourses = [
    {
      title: 'Complete Web Development Bootcamp',
      instructor: 'SkillSync Team',
      rating: 4.7,
      students: '850',
      image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=400&h=225&fit=crop'
    },
    {
      title: 'Python for Data Science',
      instructor: 'SkillSync Team',
      rating: 4.6,
      students: '620',
      image: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=400&h=225&fit=crop'
    },
    {
      title: 'React - The Complete Guide',
      instructor: 'SkillSync Team',
      rating: 4.8,
      students: '720',
      image: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=400&h=225&fit=crop'
    },
    {
      title: 'Machine Learning A-Z',
      instructor: 'SkillSync Team',
      rating: 4.5,
      students: '910',
      image: 'https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=400&h=225&fit=crop'
    }
  ]

  return (
    <div style={{ background: '#f7f9fa' }}>
      {/* Hero Banner - Udemy Style */}
      <div style={{
        background: 'white',
        padding: '0 50px',
        boxShadow: '0 2px 4px rgba(0,0,0,.08)'
      }}>
        <div style={{
          maxWidth: '1340px',
          margin: '0 auto',
          display: 'flex',
          alignItems: 'center',
          minHeight: '400px',
          gap: '48px'
        }}>
          {/* Left Content */}
          <div style={{ flex: 1 }}>
            <Title level={1} style={{
              fontSize: '46px',
              fontWeight: 700,
              marginBottom: '16px',
              color: '#1c1d1f',
              fontFamily: 'Poppins, sans-serif',
              lineHeight: 1.2
            }}>
              Own Your Future By<br />Learning New Skills
            </Title>
            <Paragraph style={{
              fontSize: '19px',
              color: '#1c1d1f',
              marginBottom: '24px',
              lineHeight: 1.4
            }}>
              All courses are completely FREE. Start learning today!
            </Paragraph>
            <Button
              type="primary"
              size="large"
              onClick={() => navigate('/roadmaps')}
              style={{
                height: '48px',
                padding: '0 24px',
                fontSize: '16px',
                fontWeight: 700,
                background: '#a435f0',
                borderColor: '#a435f0',
                borderRadius: '0'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = '#8710d8'
                e.currentTarget.style.borderColor = '#8710d8'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = '#a435f0'
                e.currentTarget.style.borderColor = '#a435f0'
              }}
            >
              Explore Courses
            </Button>
          </div>

          {/* Right Image */}
          <div style={{ flex: 1, maxWidth: '400px' }}>
            <img
              src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800&h=600&fit=crop"
              alt="Learning"
              style={{
                width: '100%',
                height: 'auto',
                borderRadius: '8px',
                boxShadow: '0 2px 8px rgba(0,0,0,.1)'
              }}
            />
          </div>
        </div>
      </div>

      {/* Category Tabs */}
      <div style={{
        background: 'white',
        borderBottom: '1px solid #d1d7dc',
        padding: '0 50px'
      }}>
        <div style={{ maxWidth: '1340px', margin: '0 auto' }}>
          <Tabs
            activeKey={activeCategory}
            onChange={setActiveCategory}
            items={categories.map(cat => ({
              key: cat.key,
              label: <span style={{ fontSize: '15px', fontWeight: 600 }}>{cat.label}</span>
            }))}
          />
        </div>
      </div>

      {/* Main Content */}
      <div style={{ maxWidth: '1340px', margin: '0 auto', padding: '48px 50px' }}>

        {/* Trending Courses Section */}
        <div style={{ marginBottom: '64px' }}>
          <Title level={2} style={{
            fontSize: '32px',
            fontWeight: 700,
            marginBottom: '8px',
            color: '#1c1d1f',
            fontFamily: 'Poppins, sans-serif'
          }}>
            Trending Courses
          </Title>
          <Paragraph style={{ fontSize: '16px', color: '#6a6f73', marginBottom: '24px' }}>
            Most popular courses in {categories.find(c => c.key === activeCategory)?.label || 'All Categories'}
          </Paragraph>

          <Row gutter={[16, 16]}>
            {trendingCourses.map((course, index) => (
              <Col xs={24} sm={12} md={6} key={index}>
                <Card
                  hoverable
                  cover={
                    <div style={{ position: 'relative', overflow: 'hidden' }}>
                      <img
                        alt={course.title}
                        src={course.image}
                        style={{
                          width: '100%',
                          height: '180px',
                          objectFit: 'cover',
                          transition: 'transform 0.3s ease'
                        }}
                        onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.05)'}
                        onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
                        onError={(e) => {
                          e.currentTarget.src = 'https://via.placeholder.com/400x225/667eea/ffffff?text=Course'
                        }}
                      />
                    </div>
                  }
                  bodyStyle={{ padding: '12px' }}
                  style={{
                    border: '1px solid #d1d7dc',
                    borderRadius: '0',
                    transition: 'box-shadow 0.2s ease'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.boxShadow = '0 2px 8px rgba(0,0,0,.15)'
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.boxShadow = 'none'
                  }}
                  onClick={() => navigate('/roadmaps')}
                >
                  <Title level={5} style={{
                    fontSize: '16px',
                    fontWeight: 700,
                    marginBottom: '4px',
                    color: '#1c1d1f',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                    display: '-webkit-box',
                    WebkitLineClamp: 2,
                    WebkitBoxOrient: 'vertical',
                    minHeight: '44px'
                  }}>
                    {course.title}
                  </Title>
                  <Text style={{ fontSize: '13px', color: '#6a6f73', display: 'block', marginBottom: '4px' }}>
                    {course.instructor}
                  </Text>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '4px', marginBottom: '4px' }}>
                    <Text strong style={{ fontSize: '14px', color: '#b4690e' }}>{course.rating}</Text>
                    <StarFilled style={{ fontSize: '12px', color: '#b4690e' }} />
                    <Text style={{ fontSize: '12px', color: '#6a6f73' }}>({course.students})</Text>
                  </div>
                  <Text strong style={{ fontSize: '16px', color: '#11998e' }}>FREE</Text>
                </Card>
              </Col>
            ))}
          </Row>
        </div>

        {/* Featured Section - Dark Background */}
        <div style={{
          background: '#2d2f31',
          padding: '64px 48px',
          borderRadius: '8px',
          marginBottom: '64px',
          color: 'white'
        }}>
          <Row gutter={48} align="middle">
            <Col xs={24} md={14}>
              <Title level={2} style={{
                color: 'white',
                fontSize: '32px',
                fontWeight: 700,
                marginBottom: '16px',
                fontFamily: 'Poppins, sans-serif'
              }}>
                Reimagine your career in the AI era
              </Title>
              <Paragraph style={{ fontSize: '17px', color: 'white', marginBottom: '24px', opacity: 0.9 }}>
                Sharpen your skills with Personal Plan. Get access to a variety of fresh content from real-world experts.
              </Paragraph>
              <Space direction="vertical" size="small" style={{ marginBottom: '24px' }}>
                {['Learn AI and more', 'Prep for a certification', 'Practice with AI coaching', 'Advance your career'].map((item, i) => (
                  <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <div style={{
                      width: '24px',
                      height: '24px',
                      borderRadius: '50%',
                      background: 'rgba(255,255,255,0.2)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center'
                    }}>
                      <span style={{ fontSize: '14px' }}>✓</span>
                    </div>
                    <Text style={{ color: 'white', fontSize: '16px' }}>{item}</Text>
                  </div>
                ))}
              </Space>
              <Button
                size="large"
                style={{
                  height: '48px',
                  padding: '0 24px',
                  fontSize: '16px',
                  fontWeight: 700,
                  background: 'white',
                  color: '#1c1d1f',
                  border: 'none',
                  borderRadius: '0'
                }}
              >
                Learn more
              </Button>
              <Text style={{ display: 'block', marginTop: '12px', fontSize: '13px', opacity: 0.8 }}>
                Completely free for all learners
              </Text>
            </Col>
            <Col xs={24} md={10}>
              <img
                src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=600&h=400&fit=crop"
                alt="AI Learning"
                style={{
                  width: '100%',
                  borderRadius: '8px',
                  boxShadow: '0 4px 12px rgba(0,0,0,.3)'
                }}
              />
            </Col>
          </Row>
        </div>

        {/* Stats Section */}
        <div style={{ marginBottom: '64px' }}>
          <Title level={2} style={{
            fontSize: '32px',
            fontWeight: 700,
            marginBottom: '32px',
            color: '#1c1d1f',
            textAlign: 'center',
            fontFamily: 'Poppins, sans-serif'
          }}>
            Why Choose SkillSync?
          </Title>
          <Row gutter={[32, 32]}>
            {[
              { icon: <BookOutlined />, title: `${stats.roadmaps}+ Courses`, desc: 'Choose from thousands of online courses' },
              { icon: <TeamOutlined />, title: 'Expert Instructors', desc: 'Learn from industry professionals' },
              { icon: <ClockCircleOutlined />, title: 'Lifetime Access', desc: 'Learn at your own pace, anytime' },
              { icon: <SafetyCertificateOutlined />, title: 'Certificates', desc: 'Earn certificates upon completion' }
            ].map((item, i) => (
              <Col xs={24} sm={12} md={6} key={i}>
                <div style={{ textAlign: 'center' }}>
                  <div style={{
                    fontSize: '48px',
                    color: '#a435f0',
                    marginBottom: '16px'
                  }}>
                    {item.icon}
                  </div>
                  <Title level={4} style={{
                    fontSize: '18px',
                    fontWeight: 700,
                    marginBottom: '8px',
                    color: '#1c1d1f'
                  }}>
                    {item.title}
                  </Title>
                  <Text style={{ fontSize: '14px', color: '#6a6f73' }}>
                    {item.desc}
                  </Text>
                </div>
              </Col>
            ))}
          </Row>
        </div>

        {/* CTA Section */}
        <div style={{
          background: 'white',
          border: '1px solid #d1d7dc',
          padding: '48px',
          textAlign: 'center',
          borderRadius: '8px'
        }}>
          <Title level={2} style={{
            fontSize: '32px',
            fontWeight: 700,
            marginBottom: '16px',
            color: '#1c1d1f',
            fontFamily: 'Poppins, sans-serif'
          }}>
            Ready to Start Your Learning Journey?
          </Title>
          <Paragraph style={{ fontSize: '17px', color: '#6a6f73', marginBottom: '32px' }}>
            Join thousands of learners achieving their goals
          </Paragraph>
          <Button
            type="primary"
            size="large"
            icon={<RocketOutlined />}
            onClick={() => navigate('/register')}
            style={{
              height: '56px',
              padding: '0 32px',
              fontSize: '17px',
              fontWeight: 700,
              background: '#a435f0',
              borderColor: '#a435f0',
              borderRadius: '0'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = '#8710d8'
              e.currentTarget.style.borderColor = '#8710d8'
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = '#a435f0'
              e.currentTarget.style.borderColor = '#a435f0'
            }}
          >
            GET STARTED TODAY
          </Button>
        </div>
      </div>
    </div>
  )
}

export default Home
