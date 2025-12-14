import React from 'react'
import { Typography, Breadcrumb } from 'antd'
import { Link } from 'react-router-dom'
import { HomeOutlined, LockOutlined } from '@ant-design/icons'

const { Title, Paragraph, Text } = Typography

const PrivacyPolicy: React.FC = () => {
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
                        <Breadcrumb.Item>Privacy Policy</Breadcrumb.Item>
                    </Breadcrumb>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                        <LockOutlined style={{ fontSize: '36px', color: '#a435f0' }} />
                        <Title level={1} style={{ color: 'white', margin: 0 }}>Privacy Policy</Title>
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
                        <Title level={3}>1. Introduction</Title>
                        <Paragraph style={{ fontSize: '15px', lineHeight: 1.8, color: '#374151' }}>
                            Welcome to SkillSync. We respect your privacy and are committed to protecting your personal data.
                            This privacy policy will inform you about how we look after your personal data when you visit our
                            website and tell you about your privacy rights.
                        </Paragraph>
                    </section>

                    <section style={{ marginBottom: '32px' }}>
                        <Title level={3}>2. Data We Collect</Title>
                        <Paragraph style={{ fontSize: '15px', lineHeight: 1.8, color: '#374151' }}>
                            We may collect, use, store and transfer different kinds of personal data about you:
                        </Paragraph>
                        <ul style={{ fontSize: '15px', lineHeight: 2, color: '#374151' }}>
                            <li><strong>Identity Data:</strong> includes first name, last name, username</li>
                            <li><strong>Contact Data:</strong> includes email address</li>
                            <li><strong>Technical Data:</strong> includes IP address, browser type, time zone</li>
                            <li><strong>Usage Data:</strong> includes information about how you use our website and services</li>
                            <li><strong>Learning Data:</strong> includes your progress, certificates, and course completions</li>
                        </ul>
                    </section>

                    <section style={{ marginBottom: '32px' }}>
                        <Title level={3}>3. How We Use Your Data</Title>
                        <Paragraph style={{ fontSize: '15px', lineHeight: 1.8, color: '#374151' }}>
                            We use your personal data to:
                        </Paragraph>
                        <ul style={{ fontSize: '15px', lineHeight: 2, color: '#374151' }}>
                            <li>Provide and manage your account</li>
                            <li>Deliver personalized learning experiences</li>
                            <li>Track your learning progress and issue certificates</li>
                            <li>Send you relevant notifications and updates</li>
                            <li>Improve our platform and services</li>
                        </ul>
                    </section>

                    <section style={{ marginBottom: '32px' }}>
                        <Title level={3}>4. Data Security</Title>
                        <Paragraph style={{ fontSize: '15px', lineHeight: 1.8, color: '#374151' }}>
                            We have implemented appropriate security measures to prevent your personal data from being
                            accidentally lost, used, or accessed in an unauthorized way. We use encryption, secure servers,
                            and regular security audits to protect your information.
                        </Paragraph>
                    </section>

                    <section style={{ marginBottom: '32px' }}>
                        <Title level={3}>5. Your Rights</Title>
                        <Paragraph style={{ fontSize: '15px', lineHeight: 1.8, color: '#374151' }}>
                            You have the right to:
                        </Paragraph>
                        <ul style={{ fontSize: '15px', lineHeight: 2, color: '#374151' }}>
                            <li>Request access to your personal data</li>
                            <li>Request correction of your personal data</li>
                            <li>Request deletion of your personal data</li>
                            <li>Object to processing of your personal data</li>
                            <li>Request transfer of your personal data</li>
                        </ul>
                    </section>

                    <section>
                        <Title level={3}>6. Contact Us</Title>
                        <Paragraph style={{ fontSize: '15px', lineHeight: 1.8, color: '#374151' }}>
                            If you have any questions about this privacy policy, please contact us at:{' '}
                            <a href="mailto:privacy@skillsync.com" style={{ color: '#a435f0' }}>privacy@skillsync.com</a>
                        </Paragraph>
                    </section>
                </div>
            </div>
        </div>
    )
}

export default PrivacyPolicy
