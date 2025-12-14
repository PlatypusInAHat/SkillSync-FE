import React, { useState } from 'react'
import { Row, Col, Card, Typography, Tag, Tabs, Input } from 'antd'
import { BulbOutlined, CodeOutlined, UserOutlined, SearchOutlined, CheckCircleOutlined, FireOutlined } from '@ant-design/icons'

const { Title, Paragraph, Text } = Typography

const interviewTips = [
  {
    id: 1,
    category: 'Behavioral',
    question: 'Tell me about yourself',
    tip: 'Sử dụng công thức Present-Past-Future: Hiện tại bạn đang làm gì, quá khứ bạn đã làm gì, tương lai bạn muốn gì.',
    example: 'Hiện tại tôi là sinh viên năm 3 chuyên ngành CNTT, đang tập trung vào web development. Trước đây tôi đã hoàn thành 2 dự án fullstack và 1 internship 3 tháng. Tương lai tôi muốn trở thành fullstack developer chuyên nghiệp.',
    level: 'easy'
  },
  {
    id: 2,
    category: 'Technical',
    question: 'Explain the difference between var, let, and const',
    tip: 'Nhấn mạnh scope, hoisting, và re-assignment. Đưa ví dụ cụ thể cho từng trường hợp.',
    example: 'var: function-scoped, hoisted. let: block-scoped, có thể re-assign. const: block-scoped, KHÔNG thể re-assign.',
    level: 'medium'
  },
  {
    id: 3,
    category: 'Behavioral',
    question: 'Describe a challenging project',
    tip: 'Dùng phương pháp STAR: Situation (tình huống), Task (nhiệm vụ), Action (hành động), Result (kết quả).',
    example: 'Situation: Dự án e-commerce deadline gấp. Task: Tối ưu performance. Action: Implement lazy loading, caching. Result: Giảm load time 70%.',
    level: 'medium'
  },
  {
    id: 4,
    category: 'Technical',
    question: 'What is closure in JavaScript?',
    tip: 'Giải thích đơn giản: function bên trong có thể access biến từ function bên ngoài.',
    example: 'Closure là khi inner function "nhớ" scope của outer function ngay cả khi đã return. Dùng cho counter, private variables.',
    level: 'hard'
  },
  {
    id: 5,
    category: 'Behavioral',
    question: 'Why do you want to work here?',
    tip: 'Research công ty trước! Kết nối giá trị cá nhân với mission công ty.',
    example: 'Công ty focus vào innovation, tech stack React/Node match với skillset tôi. Văn hoá learning rất phù hợp.',
    level: 'easy'
  },
  {
    id: 6,
    category: 'Technical',
    question: 'Explain event loop in Node.js',
    tip: 'Vẽ diagram nếu được! Giải thích: call stack → callback queue → event loop.',
    example: 'Event loop kiểm tra call stack có empty không, lấy callback từ queue. Microtasks ưu tiên hơn macrotasks.',
    level: 'hard'
  },
  {
    id: 7,
    category: 'Behavioral',
    question: 'What are your weaknesses?',
    tip: 'Chọn weakness thật nhưng không critical, và nói cách bạn đang improve.',
    example: 'Perfectionism quá mức. Giờ tôi học prioritize và ship MVP trước, iterate sau.',
    level: 'medium'
  },
  {
    id: 8,
    category: 'Technical',
    question: 'SQL vs NoSQL?',
    tip: 'So sánh structure, scalability, use cases.',
    example: 'SQL: structured, ACID, vertical scaling. NoSQL: flexible schema, horizontal scaling.',
    level: 'medium'
  },
  {
    id: 9,
    category: 'Behavioral',
    question: 'How do you handle conflicts?',
    tip: 'Focus vào communication và problem-solving.',
    example: 'Lắng nghe cả 2 bên, tìm root cause, propose solution dựa trên data.',
    level: 'easy'
  },
  {
    id: 10,
    category: 'Technical',
    question: 'RESTful API principles?',
    tip: 'Nhắc đến HTTP methods, status codes, stateless.',
    example: 'Stateless, resource-based URLs, HTTP methods chuẩn, status codes đúng.',
    level: 'medium'
  },
  {
    id: 11,
    category: 'Behavioral',
    question: 'Where do you see yourself in 5 years?',
    tip: 'Balance giữa ambition và realism.',
    example: '2-3 năm master fullstack, năm 4-5 lead team hoặc senior engineer.',
    level: 'easy'
  },
  {
    id: 12,
    category: 'Technical',
    question: 'What is Docker?',
    tip: 'Giải thích containerization, so sánh với VM.',
    example: 'Docker đóng gói app + dependencies thành container. Solves "works on my machine" problem.',
    level: 'hard'
  }
]

const Exercises: React.FC = () => {
  const [activeTab, setActiveTab] = useState('all')
  const [searchText, setSearchText] = useState('')
  const [expandedId, setExpandedId] = useState<number | null>(null)

  const getLevelInfo = (level: string) => {
    switch (level) {
      case 'easy': return { color: '#10b981', bg: '#ecfdf5', label: 'Dễ' }
      case 'medium': return { color: '#f59e0b', bg: '#fffbeb', label: 'Trung bình' }
      case 'hard': return { color: '#ef4444', bg: '#fef2f2', label: 'Khó' }
      default: return { color: '#6b7280', bg: '#f9fafb', label: level }
    }
  }

  const filteredTips = interviewTips.filter(tip => {
    const matchesCategory = activeTab === 'all' || tip.category.toLowerCase() === activeTab
    const matchesSearch = tip.question.toLowerCase().includes(searchText.toLowerCase())
    return matchesCategory && matchesSearch
  })

  const behavioralCount = interviewTips.filter(t => t.category === 'Behavioral').length
  const technicalCount = interviewTips.filter(t => t.category === 'Technical').length

  return (
    <div style={{ background: '#f8fafc', minHeight: '100vh' }}>
      {/* Hero Header */}
      <div style={{
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        padding: '48px 50px 64px',
        color: 'white'
      }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '16px' }}>
            <BulbOutlined style={{ fontSize: '40px' }} />
            <Title level={1} style={{
              color: 'white',
              margin: 0,
              fontFamily: 'Poppins, sans-serif',
              fontWeight: 700
            }}>
              Interview Tips & Tricks
            </Title>
          </div>
          <Paragraph style={{
            color: 'rgba(255,255,255,0.9)',
            fontSize: '18px',
            marginBottom: '32px',
            maxWidth: '600px'
          }}>
            Tổng hợp các câu hỏi phổ biến nhất trong phỏng vấn kèm mẹo trả lời thông minh
          </Paragraph>

          {/* Stats */}
          <Row gutter={24}>
            <Col>
              <div style={{
                background: 'rgba(255,255,255,0.15)',
                backdropFilter: 'blur(10px)',
                borderRadius: '12px',
                padding: '16px 24px',
                display: 'flex',
                alignItems: 'center',
                gap: '12px'
              }}>
                <UserOutlined style={{ fontSize: '24px' }} />
                <div>
                  <div style={{ fontSize: '24px', fontWeight: 700 }}>{behavioralCount}</div>
                  <div style={{ fontSize: '13px', opacity: 0.9 }}>Behavioral</div>
                </div>
              </div>
            </Col>
            <Col>
              <div style={{
                background: 'rgba(255,255,255,0.15)',
                backdropFilter: 'blur(10px)',
                borderRadius: '12px',
                padding: '16px 24px',
                display: 'flex',
                alignItems: 'center',
                gap: '12px'
              }}>
                <CodeOutlined style={{ fontSize: '24px' }} />
                <div>
                  <div style={{ fontSize: '24px', fontWeight: 700 }}>{technicalCount}</div>
                  <div style={{ fontSize: '13px', opacity: 0.9 }}>Technical</div>
                </div>
              </div>
            </Col>
            <Col>
              <div style={{
                background: 'rgba(255,255,255,0.15)',
                backdropFilter: 'blur(10px)',
                borderRadius: '12px',
                padding: '16px 24px',
                display: 'flex',
                alignItems: 'center',
                gap: '12px'
              }}>
                <FireOutlined style={{ fontSize: '24px' }} />
                <div>
                  <div style={{ fontSize: '24px', fontWeight: 700 }}>{interviewTips.length}</div>
                  <div style={{ fontSize: '13px', opacity: 0.9 }}>Total Tips</div>
                </div>
              </div>
            </Col>
          </Row>
        </div>
      </div>

      {/* Main Content */}
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 50px' }}>
        {/* Filter Bar */}
        <div style={{
          background: 'white',
          borderRadius: '16px',
          padding: '16px 24px',
          marginTop: '-32px',
          boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '24px',
          marginBottom: '32px'
        }}>
          <Tabs
            activeKey={activeTab}
            onChange={setActiveTab}
            items={[
              { key: 'all', label: `Tất cả (${interviewTips.length})` },
              { key: 'behavioral', label: `Behavioral (${behavioralCount})` },
              { key: 'technical', label: `Technical (${technicalCount})` }
            ]}
            style={{ marginBottom: 0 }}
          />
          <Input
            prefix={<SearchOutlined style={{ color: '#9ca3af' }} />}
            placeholder="Tìm kiếm câu hỏi..."
            value={searchText}
            onChange={e => setSearchText(e.target.value)}
            style={{ maxWidth: '300px', borderRadius: '8px' }}
          />
        </div>

        {/* Questions Grid */}
        <Row gutter={[24, 24]} style={{ paddingBottom: '48px' }}>
          {filteredTips.map((tip) => {
            const levelInfo = getLevelInfo(tip.level)
            const isExpanded = expandedId === tip.id

            return (
              <Col xs={24} md={12} lg={8} key={tip.id}>
                <Card
                  hoverable
                  style={{
                    borderRadius: '16px',
                    border: 'none',
                    boxShadow: isExpanded ? '0 8px 30px rgba(102, 126, 234, 0.25)' : '0 2px 8px rgba(0,0,0,0.06)',
                    transition: 'all 0.3s ease',
                    cursor: 'pointer',
                    height: isExpanded ? 'auto' : '200px',
                    overflow: 'hidden'
                  }}
                  bodyStyle={{ padding: '24px' }}
                  onClick={() => setExpandedId(isExpanded ? null : tip.id)}
                >
                  {/* Header */}
                  <div style={{ display: 'flex', gap: '8px', marginBottom: '12px' }}>
                    <Tag style={{
                      background: tip.category === 'Behavioral' ? '#ede9fe' : '#dcfce7',
                      color: tip.category === 'Behavioral' ? '#7c3aed' : '#16a34a',
                      border: 'none',
                      borderRadius: '6px',
                      fontWeight: 600,
                      fontSize: '11px'
                    }}>
                      {tip.category === 'Behavioral' ? <UserOutlined /> : <CodeOutlined />} {tip.category}
                    </Tag>
                    <Tag style={{
                      background: levelInfo.bg,
                      color: levelInfo.color,
                      border: 'none',
                      borderRadius: '6px',
                      fontWeight: 600,
                      fontSize: '11px'
                    }}>
                      {levelInfo.label}
                    </Tag>
                  </div>

                  {/* Question */}
                  <Title level={5} style={{
                    marginBottom: '12px',
                    fontSize: '16px',
                    fontWeight: 600,
                    color: '#1f2937',
                    lineHeight: 1.4
                  }}>
                    {tip.question}
                  </Title>

                  {/* Preview */}
                  {!isExpanded && (
                    <Text style={{ color: '#6b7280', fontSize: '14px' }}>
                      Click để xem mẹo trả lời...
                    </Text>
                  )}

                  {/* Expanded Content */}
                  {isExpanded && (
                    <div style={{ marginTop: '16px' }}>
                      <div style={{
                        background: '#fef3c7',
                        borderRadius: '12px',
                        padding: '16px',
                        marginBottom: '16px'
                      }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
                          <BulbOutlined style={{ color: '#f59e0b', fontSize: '18px' }} />
                          <Text strong style={{ color: '#92400e' }}>Mẹo trả lời</Text>
                        </div>
                        <Text style={{ color: '#78350f', fontSize: '14px', lineHeight: 1.6 }}>
                          {tip.tip}
                        </Text>
                      </div>

                      <div style={{
                        background: '#ecfdf5',
                        borderRadius: '12px',
                        padding: '16px'
                      }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
                          <CheckCircleOutlined style={{ color: '#10b981', fontSize: '18px' }} />
                          <Text strong style={{ color: '#065f46' }}>Câu trả lời mẫu</Text>
                        </div>
                        <Text style={{ color: '#064e3b', fontSize: '14px', lineHeight: 1.6, fontStyle: 'italic' }}>
                          "{tip.example}"
                        </Text>
                      </div>
                    </div>
                  )}
                </Card>
              </Col>
            )
          })}
        </Row>
      </div>
    </div>
  )
}

export default Exercises
