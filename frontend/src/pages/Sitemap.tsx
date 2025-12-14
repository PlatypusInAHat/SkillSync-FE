import React from 'react'
import { Typography, Breadcrumb, Card, Row, Col } from 'antd'
import { Link } from 'react-router-dom'
import {
    HomeOutlined,
    AppstoreOutlined,
    BookOutlined,
    SafetyCertificateOutlined,
    CalendarOutlined,
    RobotOutlined,
    BulbOutlined,
    UserOutlined,
    LockOutlined,
    FileTextOutlined,
    EyeOutlined
} from '@ant-design/icons'

const { Title, Text } = Typography

const Sitemap: React.FC = () => {
    const sections = [
        {
            title: 'Main Pages',
            icon: <HomeOutlined />,
            links: [
                { name: 'Home', path: '/' },
                { name: 'Courses & Roadmaps', path: '/roadmaps' },
                { name: 'Exercises & Practice', path: '/exercises' },
                { name: 'Certificates', path: '/certificates' }
            ]
        },
        {
            title: 'Learning Tools',
            icon: <BookOutlined />,
            links: [
                { name: 'AI Interview Practice', path: '/interviews' },
                { name: 'Learning Calendar', path: '/calendar' },
                { name: 'My Progress', path: '/progress' },
                { name: 'My CVs', path: '/cvs' }
            ]
        },
        {
            title: 'Account',
            icon: <UserOutlined />,
            links: [
                { name: 'Sign In', path: '/login' },
                { name: 'Sign Up', path: '/register' },
                { name: 'My Account', path: '/account' }
            ]
        },
        {
            title: 'Legal',
            icon: <FileTextOutlined />,
            links: [
                { name: 'Privacy Policy', path: '/privacy' },
                { name: 'Terms of Service', path: '/terms' },
                { name: 'Accessibility', path: '/accessibility' },
                { name: 'Sitemap', path: '/sitemap' }
            ]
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
                        <Breadcrumb.Item>Sitemap</Breadcrumb.Item>
                    </Breadcrumb>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                        <AppstoreOutlined style={{ fontSize: '36px', color: '#a435f0' }} />
                        <Title level={1} style={{ color: 'white', margin: 0 }}>Sitemap</Title>
                    </div>
                    <Text style={{ color: 'rgba(255,255,255,0.7)', marginTop: '8px', display: 'block' }}>
                        Quick overview of all pages on SkillSync
                    </Text>
                </div>
            </div>

            {/* Content */}
            <div style={{ maxWidth: '900px', margin: '0 auto', padding: '48px 50px' }}>
                <Row gutter={[24, 24]}>
                    {sections.map((section, i) => (
                        <Col xs={24} md={12} key={i}>
                            <Card
                                style={{
                                    borderRadius: '16px',
                                    height: '100%',
                                    boxShadow: '0 2px 8px rgba(0,0,0,0.06)'
                                }}
                            >
                                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '20px' }}>
                                    <div style={{
                                        width: '40px',
                                        height: '40px',
                                        borderRadius: '10px',
                                        background: 'linear-gradient(135deg, #a435f0 0%, #8710d8 100%)',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        color: 'white',
                                        fontSize: '18px'
                                    }}>
                                        {section.icon}
                                    </div>
                                    <Title level={4} style={{ margin: 0 }}>{section.title}</Title>
                                </div>
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                                    {section.links.map((link, j) => (
                                        <Link
                                            key={j}
                                            to={link.path}
                                            style={{
                                                color: '#374151',
                                                fontSize: '15px',
                                                display: 'flex',
                                                alignItems: 'center',
                                                gap: '8px',
                                                padding: '8px 12px',
                                                borderRadius: '8px',
                                                transition: 'all 0.2s ease',
                                                textDecoration: 'none'
                                            }}
                                            onMouseEnter={(e) => {
                                                e.currentTarget.style.background = '#f3f4f6'
                                                e.currentTarget.style.color = '#a435f0'
                                            }}
                                            onMouseLeave={(e) => {
                                                e.currentTarget.style.background = 'transparent'
                                                e.currentTarget.style.color = '#374151'
                                            }}
                                        >
                                            → {link.name}
                                        </Link>
                                    ))}
                                </div>
                            </Card>
                        </Col>
                    ))}
                </Row>
            </div>
        </div>
    )
}

export default Sitemap
