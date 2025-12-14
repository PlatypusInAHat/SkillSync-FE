import React from 'react'
import { Form, Input, Button, message, Typography, Row, Col, Checkbox } from 'antd'
import { useNavigate, Link } from 'react-router-dom'
import { UserOutlined, LockOutlined, MailOutlined, BookOutlined, TrophyOutlined, RocketOutlined } from '@ant-design/icons'
import api from '../services/api'

const { Title, Text, Paragraph } = Typography

const Register: React.FC = () => {
  const navigate = useNavigate()

  const onFinish = async (values: { email: string; password: string; full_name: string }) => {
    try {
      await api.post('/api/auth/register', values)
      message.success('Registration successful! Please login.')
      navigate('/login')
    } catch (err: any) {
      message.error(err.response?.data?.error || 'Registration failed')
    }
  }

  const benefits = [
    'Access to 100+ courses and roadmaps',
    'AI-powered interview practice',
    'Earn certificates on completion',
    'Track your learning progress',
    'Join our community of learners'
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
            Start your learning journey today
          </Title>

          <Paragraph style={{ color: 'rgba(255,255,255,0.7)', fontSize: '16px', marginBottom: '40px' }}>
            Create your free account and unlock unlimited access to courses, certificates, and more.
          </Paragraph>

          {/* Benefits */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {benefits.map((benefit, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <div style={{
                  width: '24px',
                  height: '24px',
                  borderRadius: '50%',
                  background: '#a435f0',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'white',
                  fontSize: '12px'
                }}>
                  ✓
                </div>
                <Text style={{ color: 'rgba(255,255,255,0.9)', fontSize: '15px' }}>{benefit}</Text>
              </div>
            ))}
          </div>

          {/* Testimonial */}
          <div style={{
            marginTop: '48px',
            padding: '24px',
            background: 'rgba(255,255,255,0.05)',
            borderRadius: '12px',
            borderLeft: '4px solid #a435f0'
          }}>
            <Text style={{ color: 'rgba(255,255,255,0.9)', fontSize: '15px', fontStyle: 'italic', display: 'block' }}>
              "SkillSync helped me land my dream job as a software developer. The AI interview practice was a game-changer!"
            </Text>
            <Text style={{ color: '#a435f0', marginTop: '12px', display: 'block', fontWeight: 600 }}>
              — Nguyen Van A, Software Developer
            </Text>
          </div>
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
          <Title level={2} style={{ marginBottom: '8px' }}>Create an account</Title>
          <Text style={{ color: '#6b7280' }}>It's free and takes less than a minute</Text>
        </div>

        <Form layout="vertical" onFinish={onFinish} size="large">
          <Form.Item
            label={<span style={{ fontWeight: 600 }}>Full Name</span>}
            name="full_name"
            rules={[{ required: true, message: 'Please enter your name' }]}
          >
            <Input
              prefix={<UserOutlined style={{ color: '#9ca3af' }} />}
              placeholder="Enter your full name"
              style={{
                height: '48px',
                borderRadius: '8px',
                border: '1px solid #e5e7eb'
              }}
            />
          </Form.Item>

          <Form.Item
            label={<span style={{ fontWeight: 600 }}>Email</span>}
            name="email"
            rules={[{ required: true, type: 'email', message: 'Please enter a valid email' }]}
          >
            <Input
              prefix={<MailOutlined style={{ color: '#9ca3af' }} />}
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
            rules={[
              { required: true, message: 'Please enter a password' },
              { min: 6, message: 'Password must be at least 6 characters' }
            ]}
          >
            <Input.Password
              prefix={<LockOutlined style={{ color: '#9ca3af' }} />}
              placeholder="Create a password (min. 6 characters)"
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
              Create account
            </Button>
          </Form.Item>
        </Form>

        <div style={{ textAlign: 'center', marginTop: '24px' }}>
          <Text style={{ color: '#6b7280' }}>
            Already have an account?{' '}
            <Link to="/login" style={{ color: '#a435f0', fontWeight: 600 }}>
              Sign in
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
            By signing up, you agree to our Terms of Service and Privacy Policy
          </Text>
        </div>
      </div>
    </div>
  )
}

export default Register
