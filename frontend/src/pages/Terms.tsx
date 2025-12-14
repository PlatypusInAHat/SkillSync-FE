import React from 'react'
import { Typography, Breadcrumb } from 'antd'
import { Link } from 'react-router-dom'
import { HomeOutlined, FileTextOutlined } from '@ant-design/icons'

const { Title, Paragraph, Text } = Typography

const Terms: React.FC = () => {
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
                        <Breadcrumb.Item>Terms of Service</Breadcrumb.Item>
                    </Breadcrumb>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                        <FileTextOutlined style={{ fontSize: '36px', color: '#a435f0' }} />
                        <Title level={1} style={{ color: 'white', margin: 0 }}>Terms of Service</Title>
                    </div>
                    <Text style={{ color: 'rgba(255,255,255,0.7)', marginTop: '8px', display: 'block' }}>
                        Last updated: December 13, 2024
                    </Text>
                </div>
            </div>

            {/* Content */}
            <div style={{ maxWidth: '900px', margin: '0 auto', padding: '48px 50px' }}>
                <div style={{ background: 'white', borderRadius: '16px', padding: '40px', boxShadow: '0 2px 8px rgba(0,0,0,0.06)' }}>

                    <section style={{ marginBottom: '32px' }}>
                        <Title level={3}>1. Acceptance of Terms</Title>
                        <Paragraph style={{ fontSize: '15px', lineHeight: 1.8, color: '#374151' }}>
                            By accessing and using SkillSync, you accept and agree to be bound by the terms and
                            provisions of this agreement. If you do not agree to abide by these terms, please do not
                            use this service.
                        </Paragraph>
                    </section>

                    <section style={{ marginBottom: '32px' }}>
                        <Title level={3}>2. Use of Service</Title>
                        <Paragraph style={{ fontSize: '15px', lineHeight: 1.8, color: '#374151' }}>
                            You agree to use SkillSync only for lawful purposes. You are responsible for:
                        </Paragraph>
                        <ul style={{ fontSize: '15px', lineHeight: 2, color: '#374151' }}>
                            <li>Maintaining the confidentiality of your account</li>
                            <li>All activities that occur under your account</li>
                            <li>Ensuring your use complies with applicable laws</li>
                            <li>Not sharing your account credentials with others</li>
                        </ul>
                    </section>

                    <section style={{ marginBottom: '32px' }}>
                        <Title level={3}>3. Content and Courses</Title>
                        <Paragraph style={{ fontSize: '15px', lineHeight: 1.8, color: '#374151' }}>
                            All courses, materials, and content on SkillSync are provided for educational purposes.
                            You may not reproduce, distribute, or create derivative works without our express permission.
                        </Paragraph>
                    </section>

                    <section style={{ marginBottom: '32px' }}>
                        <Title level={3}>4. Certificates</Title>
                        <Paragraph style={{ fontSize: '15px', lineHeight: 1.8, color: '#374151' }}>
                            Certificates are issued upon successful completion of courses. These certificates:
                        </Paragraph>
                        <ul style={{ fontSize: '15px', lineHeight: 2, color: '#374151' }}>
                            <li>Are for personal use and professional development</li>
                            <li>May be shared on professional networks</li>
                            <li>Cannot be transferred to another person</li>
                            <li>May be verified through our platform</li>
                        </ul>
                    </section>

                    <section style={{ marginBottom: '32px' }}>
                        <Title level={3}>5. AI Interview Practice</Title>
                        <Paragraph style={{ fontSize: '15px', lineHeight: 1.8, color: '#374151' }}>
                            Our AI interview practice feature is designed to help you prepare for real interviews.
                            The feedback provided is for educational purposes and should not be considered as
                            professional career advice.
                        </Paragraph>
                    </section>

                    <section style={{ marginBottom: '32px' }}>
                        <Title level={3}>6. Limitation of Liability</Title>
                        <Paragraph style={{ fontSize: '15px', lineHeight: 1.8, color: '#374151' }}>
                            SkillSync is provided "as is" without any warranties. We are not liable for any damages
                            arising from the use of our service. We reserve the right to modify or discontinue the
                            service at any time.
                        </Paragraph>
                    </section>

                    <section>
                        <Title level={3}>7. Contact</Title>
                        <Paragraph style={{ fontSize: '15px', lineHeight: 1.8, color: '#374151' }}>
                            For questions about these terms, contact us at:{' '}
                            <a href="mailto:legal@skillsync.com" style={{ color: '#a435f0' }}>legal@skillsync.com</a>
                        </Paragraph>
                    </section>
                </div>
            </div>
        </div>
    )
}

export default Terms
