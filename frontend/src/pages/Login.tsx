import React from 'react'
import { Form, Input, Button, message, Typography, Row, Col } from 'antd'
import { useNavigate, Link } from 'react-router-dom'
import { UserOutlined, LockOutlined, BookOutlined, TrophyOutlined, RocketOutlined, CheckCircleOutlined } from '@ant-design/icons'
import api from '../services/api'

const { Title, Text, Paragraph } = Typography

const Login: React.FC = () => {
  const navigate = useNavigate()

  const onFinish = async (values: { email: string; password: string }) => {
    try {
      const res = await api.post('/api/auth/login', values)
      message.success('Login successful!')
      const data = res.data?.data || res.data
      if (data.token) localStorage.setItem('token', data.token)
      if (data.user_id) localStorage.setItem('user_id', data.user_id)
      navigate('/')
    } catch (err: any) {
      message.error(err.response?.data?.error || 'Login failed')
    }
  }

  const features = [
    { icon: <BookOutlined />, text: 'Access 100+ Learning Roadmaps' },
    { icon: <TrophyOutlined />, text: 'Earn Certificates & Track Progress' },
    { icon: <RocketOutlined />, text: 'AI-Powered Interview Practice' }
  ]

  return (
    <div style={{ minHeight: '100vh', display: 'flex' }}>
      {/* Left Side - Branding */}
      <div style={{
        flex: 1,
        background: 'linear-gradient(135deg, #1c1d1f 0%, #2d2f31 100%)',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        padding: '60px',
        position: 'relative',
        overflow: 'hidden'
      }}>
        {/* Decorative circles */}
        <div style={{
          position: 'absolute',
          top: '-20%',
          right: '-10%',
          width: '400px',
          height: '400px',
          borderRadius: '50%',
          background: 'linear-gradient(135deg, rgba(164, 53, 240, 0.2) 0%, transparent 70%)'
        }} />
        <div style={{
          position: 'absolute',
          bottom: '-10%',
          left: '-5%',
          width: '300px',
          height: '300px',
          borderRadius: '50%',
          background: 'linear-gradient(135deg, rgba(164, 53, 240, 0.15) 0%, transparent 70%)'
        }} />

        <div style={{ position: 'relative', zIndex: 1 }}>
          {/* Logo */}
          <div style={{ marginBottom: '48px' }}>
            <Link to="/" style={{ textDecoration: 'none' }}>
              <span style={{
                fontSize: '32px',
                fontWeight: 700,
                color: 'white',
                fontFamily: 'Poppins, sans-serif'
              }}>
                <span style={{ color: '#a435f0' }}>⚡</span> SkillSync
              </span>
            </Link>
          </div>

          <Title level={2} style={{ color: 'white', marginBottom: '16px', fontWeight: 700 }}>
            Own your future by learning new skills online
          </Title>

          <Paragraph style={{ color: 'rgba(255,255,255,0.7)', fontSize: '16px', marginBottom: '40px' }}>
            Join millions of learners and start your journey to success today.
          </Paragraph>

          {/* Features */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            {features.map((feature, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                <div style={{
                  width: '48px',
                  height: '48px',
                  borderRadius: '12px',
                  background: 'rgba(164, 53, 240, 0.2)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#a435f0',
                  fontSize: '20px'
                }}>
                  {feature.icon}
                </div>
                <Text style={{ color: 'white', fontSize: '15px' }}>{feature.text}</Text>
              </div>
            ))}
          </div>

          {/* Stats */}
          <Row gutter={32} style={{ marginTop: '48px' }}>
            <Col>
              <div style={{ color: 'white' }}>
                <div style={{ fontSize: '32px', fontWeight: 700 }}>10K+</div>
                <div style={{ color: 'rgba(255,255,255,0.6)', fontSize: '13px' }}>Active Learners</div>
              </div>
            </Col>
            <Col>
              <div style={{ color: 'white' }}>
                <div style={{ fontSize: '32px', fontWeight: 700 }}>100+</div>
                <div style={{ color: 'rgba(255,255,255,0.6)', fontSize: '13px' }}>Courses</div>
              </div>
            </Col>
            <Col>
              <div style={{ color: 'white' }}>
                <div style={{ fontSize: '32px', fontWeight: 700 }}>95%</div>
                <div style={{ color: 'rgba(255,255,255,0.6)', fontSize: '13px' }}>Satisfaction</div>
              </div>
            </Col>
          </Row>
        </div>
      </div>

      {/* Right Side - Form */}
      <div style={{
        width: '480px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        padding: '60px',
        background: 'white'
      }}>
        <div style={{ marginBottom: '32px' }}>
          <Title level={2} style={{ marginBottom: '8px' }}>Welcome back</Title>
          <Text style={{ color: '#6b7280' }}>Sign in to your account to continue</Text>
        </div>

        <Form layout="vertical" onFinish={onFinish} size="large">
          <Form.Item
            label={<span style={{ fontWeight: 600 }}>Email</span>}
            name="email"
            rules={[{ required: true, type: 'email', message: 'Please enter a valid email' }]}
          >
            <Input
              prefix={<UserOutlined style={{ color: '#9ca3af' }} />}
              placeholder="Enter your email"
              style={{
                height: '48px',
                borderRadius: '8px',
                border: '1px solid #e5e7eb'
              }}
            />
          </Form.Item>

          <Form.Item
            label={<span style={{ fontWeight: 600 }}>Password</span>}
            name="password"
            rules={[{ required: true, message: 'Please enter your password' }]}
          >
            <Input.Password
              prefix={<LockOutlined style={{ color: '#9ca3af' }} />}
              placeholder="Enter your password"
              style={{
                height: '48px',
                borderRadius: '8px',
                border: '1px solid #e5e7eb'
              }}
            />
          </Form.Item>

          <Form.Item style={{ marginTop: '24px' }}>
            <Button
              type="primary"
              htmlType="submit"
              block
              style={{
                height: '48px',
                borderRadius: '8px',
                background: '#a435f0',
                border: 'none',
                fontSize: '16px',
                fontWeight: 600
              }}
            >
              Sign in
            </Button>
          </Form.Item>
        </Form>

        <div style={{ textAlign: 'center', marginTop: '24px' }}>
          <Text style={{ color: '#6b7280' }}>
            Don't have an account?{' '}
            <Link to="/register" style={{ color: '#a435f0', fontWeight: 600 }}>
              Sign up
            </Link>
          </Text>
        </div>

        <div style={{
          marginTop: '32px',
          paddingTop: '32px',
          borderTop: '1px solid #e5e7eb',
          textAlign: 'center'
        }}>
          <Text style={{ color: '#9ca3af', fontSize: '13px' }}>
            By signing in, you agree to our Terms of Service and Privacy Policy
          </Text>
        </div>
      </div>
    </div>
  )
}

export default Login
