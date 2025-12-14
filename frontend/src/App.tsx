import React, { useState, useEffect } from 'react'
import { Layout, Menu, Button, Dropdown } from 'antd'
import { Link, Route, Routes, useLocation, useNavigate } from 'react-router-dom'
import { UserOutlined, LogoutOutlined, DashboardOutlined, InfoCircleOutlined, SettingOutlined } from '@ant-design/icons'
import Home from './pages/Home'
import Roadmaps from './pages/Roadmaps'
import ModuleDetail from './pages/ModuleDetail'
import Login from './pages/Login'
import Register from './pages/Register'
import Account from './pages/Account'
import Admin from './pages/Admin'
import CVs from './pages/CVs'
import Exercises from './pages/Exercises'
import Calendar from './pages/Calendar'
import Progress from './pages/Progress'
import Certificates from './pages/Certificates'
import Interviews from './pages/Interviews'
import PrivacyPolicy from './pages/PrivacyPolicy'
import Terms from './pages/Terms'
import Accessibility from './pages/Accessibility'
import Sitemap from './pages/Sitemap'
import NotificationBell from './components/NotificationBell'

const { Header, Content, Footer } = Layout

const App: React.FC = () => {
  const location = useLocation()
  const navigate = useNavigate()
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [isAdmin, setIsAdmin] = useState(false)

  useEffect(() => {
    // Check if user is logged in
    const token = localStorage.getItem('token')
    const userId = localStorage.getItem('user_id')
    setIsLoggedIn(!!token)

    // Check if user is admin
    if (token && userId) {
      import('./services/api').then(({ default: api }) => {
        api.get(`/api/auth/users/${userId}`)
          .then((res) => {
            const user = res.data?.data
            setIsAdmin(user?.role === 'admin')
          })
          .catch(() => setIsAdmin(false))
      })
    } else {
      setIsAdmin(false)
    }
  }, [location.pathname])

  const handleLogout = () => {
    localStorage.removeItem('token')
    localStorage.removeItem('user_id')
    setIsLoggedIn(false)
    navigate('/login')
  }

  const userMenuItems = [
    {
      key: 'account',
      icon: <InfoCircleOutlined />,
      label: 'Thông tin tài khoản',
      onClick: () => navigate('/account')
    },
    ...(isAdmin ? [{
      key: 'admin',
      icon: <SettingOutlined />,
      label: 'Admin Panel',
      onClick: () => navigate('/admin')
    }] : []),
    {
      key: 'progress',
      icon: <DashboardOutlined />,
      label: 'My Progress',
      onClick: () => navigate('/progress')
    },
    {
      key: 'cvs',
      icon: <UserOutlined />,
      label: 'My CVs',
      onClick: () => navigate('/cvs')
    },
    {
      type: 'divider' as const
    },
    {
      key: 'logout',
      icon: <LogoutOutlined />,
      label: 'Logout',
      onClick: handleLogout
    }
  ]

  return (
    <Layout style={{ minHeight: '100vh', background: '#fff' }}>
      <Header style={{
        background: 'white',
        boxShadow: '0 2px 4px rgba(0,0,0,.08)',
        padding: '0 24px',
        display: 'flex',
        alignItems: 'center',
        height: '72px',
        position: 'sticky',
        top: 0,
        width: '100%',
        zIndex: 1000,
        borderBottom: '1px solid #d1d7dc'
      }}>
        {/* Logo */}
        <Link to="/" style={{ textDecoration: 'none' }}>
          <div style={{
            fontSize: 24,
            fontWeight: 700,
            color: '#1c1d1f',
            marginRight: 24,
            whiteSpace: 'nowrap',
            fontFamily: 'Poppins, sans-serif',
            display: 'flex',
            alignItems: 'center',
            gap: '8px'
          }}>
            <span style={{
              background: 'linear-gradient(135deg, #a435f0 0%, #8710d8 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text'
            }}>⚡</span>
            <span>SkillSync</span>
          </div>
        </Link>

        {/* Navigation Menu */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
          {[
            { path: '/roadmaps', label: 'Courses' },
            { path: '/exercises', label: 'Practice' },
            { path: '/interviews', label: 'Interview' },
            { path: '/calendar', label: 'Calendar' },
          ].map(item => (
            <Link
              key={item.path}
              to={item.path}
              style={{
                padding: '8px 12px',
                color: location.pathname === item.path ? '#a435f0' : '#1c1d1f',
                textDecoration: 'none',
                fontSize: '14px',
                fontWeight: 600,
                borderRadius: '4px',
                transition: 'all 0.2s ease'
              }}
              onMouseEnter={(e) => e.currentTarget.style.color = '#a435f0'}
              onMouseLeave={(e) => e.currentTarget.style.color = location.pathname === item.path ? '#a435f0' : '#1c1d1f'}
            >
              {item.label}
            </Link>
          ))}
        </div>

        {/* Search Bar */}
        <div style={{
          flex: 1,
          maxWidth: '600px',
          margin: '0 24px',
          display: 'flex',
          alignItems: 'center',
          background: '#f7f9fa',
          border: '1px solid #1c1d1f',
          borderRadius: '24px',
          padding: '0 16px',
          height: '48px'
        }}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#1c1d1f" strokeWidth="2">
            <circle cx="11" cy="11" r="8" />
            <line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
          <input
            type="text"
            placeholder="Search for anything"
            style={{
              flex: 1,
              border: 'none',
              background: 'transparent',
              marginLeft: '12px',
              fontSize: '14px',
              outline: 'none',
              color: '#1c1d1f'
            }}
          />
        </div>

        {/* Right Side */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <NotificationBell />

          <Link to="/certificates" style={{ textDecoration: 'none' }}>
            <Button type="text" style={{
              color: '#1c1d1f',
              fontWeight: 600,
              fontSize: '14px'
            }}>
              Certificates
            </Button>
          </Link>

          {isLoggedIn ? (
            <Dropdown menu={{ items: userMenuItems }} placement="bottomRight">
              <Button
                style={{
                  background: '#1c1d1f',
                  color: 'white',
                  border: 'none',
                  borderRadius: '4px',
                  height: '40px',
                  padding: '0 16px',
                  fontWeight: 600,
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px'
                }}
              >
                <UserOutlined />
                Account
              </Button>
            </Dropdown>
          ) : (
            <div style={{ display: 'flex', gap: '8px' }}>
              <Button
                onClick={() => navigate('/login')}
                style={{
                  border: '1px solid #1c1d1f',
                  color: '#1c1d1f',
                  borderRadius: '4px',
                  height: '40px',
                  padding: '0 16px',
                  fontWeight: 600
                }}
              >
                Log in
              </Button>
              <Button
                onClick={() => navigate('/register')}
                style={{
                  background: '#1c1d1f',
                  color: 'white',
                  border: 'none',
                  borderRadius: '4px',
                  height: '40px',
                  padding: '0 16px',
                  fontWeight: 600
                }}
              >
                Sign up
              </Button>
            </div>
          )}
        </div>
      </Header>
      <Content style={{ padding: 0, minHeight: 'calc(100vh - 128px)' }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/roadmaps" element={<Roadmaps />} />
          <Route path="/roadmaps/:roadmapId/modules/:moduleId" element={<ModuleDetail />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/account" element={<Account />} />
          <Route path="/admin" element={<Admin />} />
          <Route path="/cvs" element={<CVs />} />
          <Route path="/exercises" element={<Exercises />} />
          <Route path="/calendar" element={<Calendar />} />
          <Route path="/progress" element={<Progress />} />
          <Route path="/certificates" element={<Certificates />} />
          <Route path="/interviews" element={<Interviews />} />
          <Route path="/privacy" element={<PrivacyPolicy />} />
          <Route path="/terms" element={<Terms />} />
          <Route path="/accessibility" element={<Accessibility />} />
          <Route path="/sitemap" element={<Sitemap />} />
        </Routes>
      </Content>
      {/* Footer */}
      <footer style={{ background: '#1c1d1f', color: 'white' }}>
        {/* Top Bar */}
        <div style={{
          background: '#2d2f31',
          padding: '16px 50px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          borderBottom: '1px solid #3e4143'
        }}>
          <span style={{ fontSize: '14px' }}>
            Top companies choose <strong style={{ color: '#a435f0' }}>SkillSync</strong> to build in-demand career skills.
          </span>
        </div>

        {/* Main Footer Content */}
        <div style={{ padding: '32px 50px', maxWidth: '1340px', margin: '0 auto' }}>
          {/* Skills Section */}
          <div style={{ marginBottom: '32px' }}>
            <div style={{ fontSize: '16px', fontWeight: 700, marginBottom: '24px' }}>
              Explore top skills and certifications
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '32px' }}>
              {/* Column 1 */}
              <div>
                <div style={{ fontWeight: 700, marginBottom: '12px', fontSize: '14px' }}>Development</div>
                {['Web Development', 'JavaScript', 'React.js', 'Node.js', 'Python'].map((item, i) => (
                  <a key={i} href="#" style={{ display: 'block', color: '#cec0fc', fontSize: '13px', marginBottom: '8px', textDecoration: 'none' }}>{item}</a>
                ))}
              </div>
              {/* Column 2 */}
              <div>
                <div style={{ fontWeight: 700, marginBottom: '12px', fontSize: '14px' }}>Data Science</div>
                {['Machine Learning', 'Data Analysis', 'Python', 'Deep Learning', 'AI'].map((item, i) => (
                  <a key={i} href="#" style={{ display: 'block', color: '#cec0fc', fontSize: '13px', marginBottom: '8px', textDecoration: 'none' }}>{item}</a>
                ))}
              </div>
              {/* Column 3 */}
              <div>
                <div style={{ fontWeight: 700, marginBottom: '12px', fontSize: '14px' }}>IT Certifications</div>
                {['AWS', 'Cloud Computing', 'Kubernetes', 'Docker', 'DevOps'].map((item, i) => (
                  <a key={i} href="#" style={{ display: 'block', color: '#cec0fc', fontSize: '13px', marginBottom: '8px', textDecoration: 'none' }}>{item}</a>
                ))}
              </div>
              {/* Column 4 */}
              <div>
                <div style={{ fontWeight: 700, marginBottom: '12px', fontSize: '14px' }}>Soft Skills</div>
                {['Leadership', 'Communication', 'Project Management', 'Team Building', 'Problem Solving'].map((item, i) => (
                  <a key={i} href="#" style={{ display: 'block', color: '#cec0fc', fontSize: '13px', marginBottom: '8px', textDecoration: 'none' }}>{item}</a>
                ))}
              </div>
            </div>
          </div>

          <div style={{ borderTop: '1px solid #3e4143', paddingTop: '32px', marginTop: '16px' }}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '32px' }}>
              {/* About */}
              <div>
                <div style={{ fontWeight: 700, marginBottom: '12px', fontSize: '14px' }}>About</div>
                {['About us', 'Careers', 'Contact us', 'Blog'].map((item, i) => (
                  <a key={i} href="#" style={{ display: 'block', color: '#a0a0a0', fontSize: '13px', marginBottom: '8px', textDecoration: 'none' }}>{item}</a>
                ))}
              </div>
              {/* Discover */}
              <div>
                <div style={{ fontWeight: 700, marginBottom: '12px', fontSize: '14px' }}>Discover</div>
                {['All Courses', 'Learning Paths', 'AI Assistant', 'Certificates'].map((item, i) => (
                  <a key={i} href="#" style={{ display: 'block', color: '#a0a0a0', fontSize: '13px', marginBottom: '8px', textDecoration: 'none' }}>{item}</a>
                ))}
              </div>
              {/* Community */}
              <div>
                <div style={{ fontWeight: 700, marginBottom: '12px', fontSize: '14px' }}>Community</div>
                {['Forums', 'Discord', 'Events', 'Help Center'].map((item, i) => (
                  <a key={i} href="#" style={{ display: 'block', color: '#a0a0a0', fontSize: '13px', marginBottom: '8px', textDecoration: 'none' }}>{item}</a>
                ))}
              </div>
              {/* Legal */}
              <div>
                <div style={{ fontWeight: 700, marginBottom: '12px', fontSize: '14px' }}>Legal</div>
                <Link to="/privacy" style={{ display: 'block', color: '#a0a0a0', fontSize: '13px', marginBottom: '8px', textDecoration: 'none' }}>Privacy Policy</Link>
                <Link to="/terms" style={{ display: 'block', color: '#a0a0a0', fontSize: '13px', marginBottom: '8px', textDecoration: 'none' }}>Terms of Service</Link>
                <Link to="/accessibility" style={{ display: 'block', color: '#a0a0a0', fontSize: '13px', marginBottom: '8px', textDecoration: 'none' }}>Accessibility</Link>
                <Link to="/sitemap" style={{ display: 'block', color: '#a0a0a0', fontSize: '13px', marginBottom: '8px', textDecoration: 'none' }}>Sitemap</Link>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div style={{
          borderTop: '1px solid #3e4143',
          padding: '24px 50px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <span style={{ fontSize: '20px', fontWeight: 700, fontFamily: 'Poppins, sans-serif' }}>⚡ SkillSync</span>
            <span style={{ fontSize: '12px', color: '#a0a0a0' }}>© {new Date().getFullYear()} SkillSync, Inc.</span>
          </div>
          <span style={{ fontSize: '13px', color: '#a0a0a0' }}>🌐 Vietnamese</span>
        </div>
      </footer>
    </Layout>
  )
}

export default App
