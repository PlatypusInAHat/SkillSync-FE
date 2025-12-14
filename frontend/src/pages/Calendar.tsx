import React, { useEffect, useState } from 'react'
import { Calendar as AntCalendar, Badge, Modal, Form, Input, DatePicker, Button, message, Typography, Select } from 'antd'
import { PlusOutlined, LeftOutlined, RightOutlined, BellOutlined, SearchOutlined } from '@ant-design/icons'
import type { Dayjs } from 'dayjs'
import dayjs from 'dayjs'
import api from '../services/api'

const { Text } = Typography

type LearningEvent = {
  event_id: string
  title: string
  description?: string
  start_utc: string
  end_utc: string
  status?: string
  color?: string
  reminder_minutes?: number
  module_id?: string
}

const Calendar: React.FC = () => {
  const [events, setEvents] = useState<LearningEvent[]>([])
  const [modalVisible, setModalVisible] = useState(false)
  const [selectedDate, setSelectedDate] = useState<Dayjs>(dayjs())
  const [currentWeek, setCurrentWeek] = useState<Dayjs>(dayjs())
  const [modules, setModules] = useState<any[]>([])
  const [form] = Form.useForm()

  const fetchModules = async () => {
    try {
      const res = await api.get('/api/roadmaps')
      const roadmaps = res.data?.data || []
      const allModules: any[] = []

      for (const roadmap of roadmaps.slice(0, 3)) {
        const detailRes = await api.get(`/api/roadmaps/${roadmap.roadmap_id}`)
        const roadmapModules = detailRes.data?.data?.modules || []
        allModules.push(...roadmapModules.map((m: any) => ({
          ...m,
          roadmap_title: roadmap.title
        })))
      }

      setModules(allModules)
    } catch (err) {
      console.error('Failed to load modules:', err)
    }
  }

  const fetchEvents = async () => {
    try {
      const res = await api.get('/api/calendar/events')
      const data = res.data?.data || res.data || []
      setEvents(Array.isArray(data) ? data : [])
    } catch (err: any) {
      message.error(err.response?.data?.error || 'Failed to load events')
      setEvents([])
    }
  }

  useEffect(() => {
    fetchEvents()
    fetchModules()
  }, [])

  const onCreateEvent = async (values: any) => {
    try {
      await api.post('/api/calendar/events', {
        title: values.title,
        description: values.description,
        start_utc: values.start_utc.toISOString(),
        end_utc: values.end_utc.toISOString(),
        module_id: values.module_id,
        reminder_minutes: values.reminder_minutes,
        status: 'planned'
      })
      message.success('Sự kiện đã được tạo!')
      setModalVisible(false)
      form.resetFields()
      fetchEvents()
    } catch (err: any) {
      message.error(err.response?.data?.error || 'Failed to create event')
    }
  }

  // Get week days
  const getWeekDays = () => {
    const startOfWeek = currentWeek.startOf('week')
    return Array.from({ length: 7 }, (_, i) => startOfWeek.add(i, 'day'))
  }

  const weekDays = getWeekDays()
  const dayNames = ['CN', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7']

  // Get events for a specific day
  const getEventsForDay = (day: Dayjs) => {
    return events.filter(e => dayjs(e.start_utc).isSame(day, 'day'))
  }

  // Event colors
  const eventColors = ['#4285f4', '#0f9d58', '#f4b400', '#db4437', '#673ab7', '#009688']

  return (
    <div style={{ display: 'flex', height: 'calc(100vh - 64px)', background: 'white' }}>
      {/* Left Sidebar */}
      <div style={{
        width: '256px',
        borderRight: '1px solid #dadce0',
        padding: '16px',
        flexShrink: 0
      }}>
        {/* Create Button */}
        <Button
          onClick={() => setModalVisible(true)}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
            height: '48px',
            padding: '0 24px',
            borderRadius: '24px',
            border: 'none',
            boxShadow: '0 1px 3px rgba(0,0,0,0.3)',
            fontSize: '14px',
            fontWeight: 500,
            marginBottom: '24px'
          }}
        >
          <PlusOutlined style={{ fontSize: '24px' }} />
          <span>Tạo</span>
        </Button>

        {/* Mini Calendar */}
        <div style={{ marginBottom: '24px' }}>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: '8px'
          }}>
            <Text strong style={{ fontSize: '14px' }}>
              Tháng {selectedDate.format('M')}, {selectedDate.format('YYYY')}
            </Text>
            <div>
              <Button
                type="text"
                size="small"
                icon={<LeftOutlined />}
                onClick={() => setSelectedDate(selectedDate.subtract(1, 'month'))}
              />
              <Button
                type="text"
                size="small"
                icon={<RightOutlined />}
                onClick={() => setSelectedDate(selectedDate.add(1, 'month'))}
              />
            </div>
          </div>
          <AntCalendar
            fullscreen={false}
            value={selectedDate}
            onSelect={(date) => {
              setSelectedDate(date)
              setCurrentWeek(date)
            }}
            headerRender={() => null}
          />
        </div>

        {/* Search */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          padding: '8px 12px',
          background: '#f1f3f4',
          borderRadius: '8px',
          cursor: 'pointer'
        }}>
          <SearchOutlined style={{ color: '#5f6368' }} />
          <Text style={{ color: '#5f6368', fontSize: '14px' }}>Tìm người</Text>
        </div>
      </div>

      {/* Main Content */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
        {/* Week Header */}
        <div style={{
          display: 'flex',
          borderBottom: '1px solid #dadce0',
          background: 'white',
          position: 'sticky',
          top: 0,
          zIndex: 10
        }}>
          {/* Time column header */}
          <div style={{ width: '60px', flexShrink: 0 }}>
            <div style={{
              height: '84px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              <Button
                type="text"
                size="small"
                icon={<LeftOutlined />}
                onClick={() => setCurrentWeek(currentWeek.subtract(1, 'week'))}
              />
              <Button
                type="text"
                size="small"
                icon={<RightOutlined />}
                onClick={() => setCurrentWeek(currentWeek.add(1, 'week'))}
              />
            </div>
          </div>
          {/* Day headers */}
          {weekDays.map((day, i) => {
            const isToday = day.isSame(dayjs(), 'day')
            return (
              <div
                key={i}
                style={{
                  flex: 1,
                  textAlign: 'center',
                  borderLeft: '1px solid #dadce0',
                  padding: '8px 0'
                }}
              >
                <div style={{
                  fontSize: '11px',
                  color: isToday ? '#1a73e8' : '#70757a',
                  fontWeight: 500,
                  marginBottom: '4px'
                }}>
                  {dayNames[i]}
                </div>
                <div style={{
                  fontSize: '26px',
                  fontWeight: 400,
                  color: isToday ? 'white' : '#70757a',
                  width: '46px',
                  height: '46px',
                  lineHeight: '46px',
                  margin: '0 auto',
                  borderRadius: '50%',
                  background: isToday ? '#1a73e8' : 'transparent',
                  cursor: 'pointer'
                }}
                  onClick={() => {
                    setSelectedDate(day)
                    setModalVisible(true)
                    form.setFieldsValue({
                      start_utc: day.hour(9),
                      end_utc: day.hour(10)
                    })
                  }}
                >
                  {day.date()}
                </div>
              </div>
            )
          })}
        </div>

        {/* Week Grid */}
        <div style={{ flex: 1, overflow: 'auto', display: 'flex' }}>
          {/* Time Column */}
          <div style={{ width: '60px', flexShrink: 0 }}>
            {Array.from({ length: 24 }, (_, i) => (
              <div
                key={i}
                style={{
                  height: '48px',
                  borderBottom: '1px solid #dadce0',
                  fontSize: '10px',
                  color: '#70757a',
                  textAlign: 'right',
                  paddingRight: '8px',
                  paddingTop: '-6px'
                }}
              >
                {i === 0 ? '' : `${i.toString().padStart(2, '0')}:00`}
              </div>
            ))}
          </div>

          {/* Day Columns */}
          {weekDays.map((day, dayIndex) => {
            const dayEvents = getEventsForDay(day)
            return (
              <div
                key={dayIndex}
                style={{
                  flex: 1,
                  borderLeft: '1px solid #dadce0',
                  position: 'relative',
                  background: day.isSame(dayjs(), 'day') ? '#e8f0fe' : 'white'
                }}
              >
                {/* Hour lines */}
                {Array.from({ length: 24 }, (_, i) => (
                  <div
                    key={i}
                    style={{
                      height: '48px',
                      borderBottom: '1px solid #dadce0',
                      cursor: 'pointer'
                    }}
                    onClick={() => {
                      setSelectedDate(day)
                      setModalVisible(true)
                      form.setFieldsValue({
                        start_utc: day.hour(i),
                        end_utc: day.hour(i + 1)
                      })
                    }}
                  />
                ))}

                {/* Events */}
                {dayEvents.map((event, eventIndex) => {
                  const startHour = dayjs(event.start_utc).hour()
                  const startMinute = dayjs(event.start_utc).minute()
                  const endHour = dayjs(event.end_utc).hour()
                  const endMinute = dayjs(event.end_utc).minute()
                  const top = startHour * 48 + (startMinute / 60) * 48
                  const height = Math.max((endHour - startHour) * 48 + ((endMinute - startMinute) / 60) * 48, 24)
                  const color = eventColors[eventIndex % eventColors.length]

                  return (
                    <div
                      key={event.event_id}
                      style={{
                        position: 'absolute',
                        top: `${top}px`,
                        left: '2px',
                        right: '2px',
                        height: `${height}px`,
                        background: color,
                        borderRadius: '4px',
                        padding: '4px 8px',
                        color: 'white',
                        fontSize: '12px',
                        fontWeight: 500,
                        overflow: 'hidden',
                        cursor: 'pointer',
                        zIndex: 5
                      }}
                      title={`${event.title}\n${dayjs(event.start_utc).format('HH:mm')} - ${dayjs(event.end_utc).format('HH:mm')}`}
                    >
                      <div style={{ fontWeight: 600 }}>{event.title}</div>
                      <div style={{ fontSize: '10px', opacity: 0.9 }}>
                        {dayjs(event.start_utc).format('HH:mm')} - {dayjs(event.end_utc).format('HH:mm')}
                      </div>
                    </div>
                  )
                })}
              </div>
            )
          })}
        </div>
      </div>

      {/* Create Event Modal */}
      <Modal
        title="Tạo sự kiện học tập"
        open={modalVisible}
        onCancel={() => {
          setModalVisible(false)
          form.resetFields()
        }}
        footer={null}
        width={500}
      >
        <Form form={form} layout="vertical" onFinish={onCreateEvent}>
          <Form.Item name="title" label="Tiêu đề" rules={[{ required: true, message: 'Vui lòng nhập tiêu đề!' }]}>
            <Input placeholder="Ví dụ: Học React Hooks" size="large" />
          </Form.Item>

          <Form.Item name="description" label="Mô tả">
            <Input.TextArea rows={2} placeholder="Mô tả chi tiết..." />
          </Form.Item>

          <Form.Item name="module_id" label="Bài học liên quan">
            <Select placeholder="Chọn bài học (tùy chọn)" allowClear showSearch optionFilterProp="children">
              {modules.map(m => (
                <Select.Option key={m.module_id} value={m.module_id}>
                  {m.title} ({m.roadmap_title})
                </Select.Option>
              ))}
            </Select>
          </Form.Item>

          <div style={{ display: 'flex', gap: '16px' }}>
            <Form.Item name="start_utc" label="Bắt đầu" rules={[{ required: true }]} style={{ flex: 1 }}>
              <DatePicker showTime format="DD/MM/YYYY HH:mm" style={{ width: '100%' }} />
            </Form.Item>
            <Form.Item name="end_utc" label="Kết thúc" rules={[{ required: true }]} style={{ flex: 1 }}>
              <DatePicker showTime format="DD/MM/YYYY HH:mm" style={{ width: '100%' }} />
            </Form.Item>
          </div>

          <Form.Item name="reminder_minutes" label={<><BellOutlined /> Nhắc nhở</>} initialValue={15}>
            <Select>
              <Select.Option value={5}>5 phút trước</Select.Option>
              <Select.Option value={15}>15 phút trước</Select.Option>
              <Select.Option value={30}>30 phút trước</Select.Option>
              <Select.Option value={60}>1 giờ trước</Select.Option>
            </Select>
          </Form.Item>

          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '8px' }}>
            <Button onClick={() => setModalVisible(false)}>Hủy</Button>
            <Button type="primary" htmlType="submit" style={{ background: '#1a73e8' }}>
              Lưu
            </Button>
          </div>
        </Form>
      </Modal>
    </div>
  )
}

export default Calendar
