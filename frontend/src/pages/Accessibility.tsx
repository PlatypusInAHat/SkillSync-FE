import React from 'react'
import { Typography, Breadcrumb, Row, Col, Card } from 'antd'
import { Link } from 'react-router-dom'
import { HomeOutlined, EyeOutlined, CheckCircleOutlined } from '@ant-design/icons'

const { Title, Paragraph, Text } = Typography

const Accessibility: React.FC = () => {
    const features = [
        {
            title: 'Keyboard Navigation',
            description: 'All interactive elements can be accessed using keyboard navigation',
            icon: '⌨️'
        },
        {
            title: 'Screen Reader Support',
            description: 'Our platform is compatible with popular screen readers',
            icon: '🔊'
        },
        {
            title: 'Color Contrast',
            description: 'We maintain WCAG 2.1 AA standard color contrast ratios',
            icon: '🎨'
        },
        {
            title: 'Text Resizing',
            description: 'Content remains readable when text is resized up to 200%',
            icon: '🔍'
        },
        {
            title: 'Alt Text',
            description: 'All images include descriptive alternative text',
            icon: '🖼️'
        },
        {
            title: 'Focus Indicators',
            description: 'Clear visual focus indicators for interactive elements',
            icon: '🎯'
        }
    ]

    return (
        <div style={{ background: '#f8fafc', minHeight: '100vh' }}>
            {/* Header */}
            <div style={{
                background: 'linear-gradient(135deg, #1c1d1f 0%, #2d2f31 100%)',
                padding: '48px 50px',
                color: 'white'
            }}>
                <div style={{ maxWidth: '900px', margin: '0 auto' }}>
                    <Breadcrumb style={{ marginBottom: '16px' }}>
                        <Breadcrumb.Item><Link to="/" style={{ color: 'rgba(255,255,255,0.7)' }}><HomeOutlined /> Home</Link></Breadcrumb.Item>
                        <Breadcrumb.Item>Accessibility</Breadcrumb.Item>
                    </Breadcrumb>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                        <EyeOutlined style={{ fontSize: '36px', color: '#a435f0' }} />
                        <Title level={1} style={{ color: 'white', margin: 0 }}>Accessibility</Title>
                    </div>
                    <Text style={{ color: 'rgba(255,255,255,0.7)', marginTop: '8px', display: 'block' }}>
                        Our commitment to making learning accessible for everyone
                    </Text>
                </div>
            </div>

            {/* Content */}
            <div style={{ maxWidth: '900px', margin: '0 auto', padding: '48px 50px' }}>
                <div style={{ background: 'white', borderRadius: '16px', padding: '40px', boxShadow: '0 2px 8px rgba(0,0,0,0.06)', marginBottom: '32px' }}>
                    <Title level={3}>Our Commitment</Title>
                    <Paragraph style={{ fontSize: '15px', lineHeight: 1.8, color: '#374151' }}>
                        SkillSync is committed to ensuring digital accessibility for people with disabilities.
                        We are continually improving the user experience for everyone and applying the relevant
                        accessibility standards to guarantee we provide equal access to all users.
                    </Paragraph>
                    <Paragraph style={{ fontSize: '15px', lineHeight: 1.8, color: '#374151' }}>
                        We aim to conform to the Web Content Accessibility Guidelines (WCAG) 2.1 Level AA standards.
                        These guidelines explain how to make web content more accessible for people with disabilities.
                    </Paragraph>
                </div>

                <Title level={3} style={{ marginBottom: '24px' }}>Accessibility Features</Title>
                <Row gutter={[16, 16]} style={{ marginBottom: '32px' }}>
                    {features.map((feature, i) => (
                        <Col xs={24} md={12} key={i}>
                            <Card style={{ borderRadius: '12px', height: '100%' }}>
                                <div style={{ display: 'flex', gap: '16px' }}>
                                    <div style={{ fontSize: '32px' }}>{feature.icon}</div>
                                    <div>
                                        <Title level={5} style={{ marginBottom: '8px' }}>{feature.title}</Title>
                                        <Text style={{ color: '#6b7280' }}>{feature.description}</Text>
                                    </div>
                                </div>
                            </Card>
                        </Col>
                    ))}
                </Row>

                <div style={{ background: 'white', borderRadius: '16px', padding: '40px', boxShadow: '0 2px 8px rgba(0,0,0,0.06)' }}>
                    <Title level={3}>Feedback</Title>
                    <Paragraph style={{ fontSize: '15px', lineHeight: 1.8, color: '#374151' }}>
                        We welcome your feedback on the accessibility of SkillSync. Please let us know if you
                        encounter accessibility barriers:
                    </Paragraph>
                    <ul style={{ fontSize: '15px', lineHeight: 2, color: '#374151' }}>
                        <li>Email: <a href="mailto:accessibility@skillsync.com" style={{ color: '#a435f0' }}>accessibility@skillsync.com</a></li>
                        <li>We try to respond to feedback within 2 business days</li>
                    </ul>
                </div>
            </div>
        </div>
    )
}

export default Accessibility
