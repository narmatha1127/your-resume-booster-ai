import { useState, useRef, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import GitHubAnalyzer from './GitHubAnalyzer'
import ResumeAnalyzer from './ResumeAnalyzer'
import InternshipScore from './InternshipScore'
import Profile from './Profile'
import Analytics from './Analytics'
import Recommendations from './Recommendations'
import ProgressTracker from './ProgressTracker'

export default function Dashboard({ page = 'overview' }) {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const [activePage, setActivePage] = useState(page)
  const [dropdownOpen, setDropdownOpen] = useState(false)
  const dropdownRef = useRef(null)

  const navItems = [
    { label: 'Overview', page: 'overview', icon: '◉' },
    { label: 'Resume Analyzer', page: 'resume', icon: '📄' },
    { label: 'GitHub Analyzer', page: 'github', icon: '⌥' },
    { label: 'Internship Score', page: 'score', icon: '★' },
    { label: 'Analytics', page: 'analytics', icon: '📊' },
    { label: 'Recommendations', page: 'recommendations', icon: '🎯' },
    { label: 'Progress Tracker', page: 'progress', icon: '📈' },
    { label: 'My Profile', page: 'profile', icon: '👤' },
  ]

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setDropdownOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  const resumeScore = parseInt(localStorage.getItem('resumeScore') || '0')
  const githubScore = parseInt(localStorage.getItem('githubScore') || '0')
  const overallScore = Math.round((resumeScore * 0.6) + (githubScore * 0.4))

  const statCards = [
    { label: 'Resume Score', value: resumeScore, suffix: '/100', bg: 'linear-gradient(135deg, #6366f1, #8b5cf6)' },
    { label: 'GitHub Score', value: githubScore, suffix: '/100', bg: 'linear-gradient(135deg, #0ea5e9, #38BDF8)' },
    { label: 'Skills Found', value: user?.skills?.length || 0, suffix: '', bg: 'linear-gradient(135deg, #22c55e, #16a34a)' },
    { label: 'Readiness', value: overallScore, suffix: '%', bg: 'linear-gradient(135deg, #f59e0b, #d97706)' },
  ]

  const initials = user?.name?.charAt(0).toUpperCase() || 'U'

  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: '#F0F4FF' }}>
      <div style={{ width: '260px', minHeight: '100vh', background: '#0A1F44', display: 'flex', flexDirection: 'column', position: 'fixed', left: 0, top: 0, bottom: 0, zIndex: 100 }}>
        <div style={{ padding: '28px 24px', borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
          <div style={{ fontSize: '18px', fontWeight: '700', color: 'white' }}>Resume Booster</div>
          <div style={{ fontSize: '12px', color: '#38BDF8', marginTop: '4px' }}>AI Platform</div>
        </div>
        <div style={{ padding: '16px 12px', flex: 1, overflowY: 'auto' }}>
          {navItems.map((item) => {
            const isActive = activePage === item.page
            return (
              <button key={item.page} onClick={() => setActivePage(item.page)} style={{ width: '100%', display: 'flex', alignItems: 'center', gap: '12px', padding: '12px 16px', borderRadius: '10px', border: 'none', cursor: 'pointer', marginBottom: '4px', background: isActive ? 'rgba(56,189,248,0.15)' : 'transparent', color: isActive ? '#38BDF8' : 'rgba(255,255,255,0.6)', fontWeight: isActive ? '600' : '400', fontSize: '14px', textAlign: 'left', transition: 'all 0.2s' }}>
                <span style={{ background: isActive ? '#38BDF8' : 'rgba(255,255,255,0.1)', color: isActive ? '#0A1F44' : 'rgba(255,255,255,0.6)', borderRadius: '6px', padding: '4px 7px', fontSize: '12px', fontWeight: '700', minWidth: '28px', textAlign: 'center' }}>{item.icon}</span>
                {item.label}
              </button>
            )
          })}
        </div>
        <div style={{ padding: '16px 12px', borderTop: '1px solid rgba(255,255,255,0.08)' }}>
          <div ref={dropdownRef} style={{ position: 'relative', marginBottom: '8px' }}>
            <div onClick={() => setDropdownOpen(!dropdownOpen)} style={{ display: 'flex', alignItems: 'center', gap: '10px', padding: '10px 14px', borderRadius: '10px', cursor: 'pointer', background: dropdownOpen ? 'rgba(255,255,255,0.08)' : 'transparent', transition: 'background 0.2s' }}>
              <div style={{ width: '36px', height: '36px', borderRadius: '50%', background: '#6366f1', border: '2px solid rgba(255,255,255,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '14px', fontWeight: '700', color: '#fff', flexShrink: 0 }}>{initials}</div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ color: 'white', fontSize: '13px', fontWeight: '600', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{user?.name || 'User'}</div>
                <div style={{ color: 'rgba(255,255,255,0.4)', fontSize: '11px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{user?.email || ''}</div>
              </div>
              <div style={{ color: 'rgba(255,255,255,0.4)', fontSize: '10px' }}>{dropdownOpen ? '▲' : '▼'}</div>
            </div>
            {dropdownOpen && (
              <div style={{ position: 'absolute', bottom: '52px', left: 0, right: 0, background: '#0f2a5a', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '10px', overflow: 'hidden', zIndex: 200 }}>
                {[
                  { icon: '👤', label: 'View Profile', page: 'profile' },
                  { icon: '📊', label: 'Analytics', page: 'analytics' },
                  { icon: '🎯', label: 'Recommendations', page: 'recommendations' },
                  { icon: '📈', label: 'Progress Tracker', page: 'progress' },
                  { icon: '◉', label: 'Dashboard', page: 'overview' },
                ].map((item, i) => (
                  <button key={i} onClick={() => { setActivePage(item.page); setDropdownOpen(false) }} style={{ width: '100%', padding: '11px 16px', background: 'transparent', border: 'none', borderBottom: '1px solid rgba(255,255,255,0.07)', color: 'rgba(255,255,255,0.8)', fontSize: '13px', textAlign: 'left', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <span style={{ fontSize: '14px' }}>{item.icon}</span>{item.label}
                  </button>
                ))}
                <button onClick={() => { handleLogout(); setDropdownOpen(false) }} style={{ width: '100%', padding: '11px 16px', background: 'transparent', border: 'none', color: '#ff6b6b', fontSize: '13px', textAlign: 'left', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <span style={{ fontSize: '14px' }}>⎋</span>Logout
                </button>
              </div>
            )}
          </div>
          <button onClick={handleLogout} style={{ width: '100%', padding: '10px', background: 'rgba(255,255,255,0.05)', color: 'rgba(255,255,255,0.5)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '8px', cursor: 'pointer', fontSize: '13px' }}>Logout</button>
        </div>
      </div>
      <div style={{ marginLeft: '260px', flex: 1, minHeight: '100vh' }}>
        {activePage === 'overview' && (
          <div style={{ padding: '32px' }}>
            <div style={{ marginBottom: '32px' }}>
              <h1 style={{ fontSize: '28px', fontWeight: '700', color: '#0A1F44', marginBottom: '4px' }}>Welcome back, {user?.name || 'User'}</h1>
              <p style={{ color: '#64748b' }}>Here is your internship readiness overview</p>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '20px', marginBottom: '32px' }}>
              {statCards.map((card, i) => (
                <div key={i} style={{ background: card.bg, borderRadius: '16px', padding: '24px', color: 'white' }}>
                  <div style={{ fontSize: '36px', fontWeight: '800', marginBottom: '4px' }}>{card.value}{card.suffix}</div>
                  <div style={{ fontSize: '13px', opacity: 0.85 }}>{card.label}</div>
                </div>
              ))}
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' }}>
              <div style={{ background: 'white', borderRadius: '16px', padding: '24px', boxShadow: '0 2px 12px rgba(0,0,0,0.06)' }}>
                <h3 style={{ color: '#0A1F44', fontWeight: '700', marginBottom: '16px' }}>Quick Actions</h3>
                {[
                  { label: 'Analyze My Resume', page: 'resume', color: '#6366f1' },
                  { label: 'Check GitHub Profile', page: 'github', color: '#0ea5e9' },
                  { label: 'View Internship Score', page: 'score', color: '#22c55e' },
                  { label: 'View Analytics', page: 'analytics', color: '#f59e0b' },
                  { label: 'View Recommendations', page: 'recommendations', color: '#14b8a6' },
                  { label: 'Progress Tracker', page: 'progress', color: '#8b5cf6' },
                  { label: 'Edit My Profile', page: 'profile', color: '#ec4899' },
                ].map((action, i) => (
                  <button key={i} onClick={() => setActivePage(action.page)} style={{ width: '100%', padding: '12px 16px', background: '#f8fafc', border: 'none', borderRadius: '8px', cursor: 'pointer', textAlign: 'left', color: action.color, fontWeight: '600', fontSize: '14px', marginBottom: '8px' }}>{action.label}</button>
                ))}
              </div>
              <div style={{ background: 'white', borderRadius: '16px', padding: '24px', boxShadow: '0 2px 12px rgba(0,0,0,0.06)' }}>
                <h3 style={{ color: '#0A1F44', fontWeight: '700', marginBottom: '16px' }}>Your Skills</h3>
                {user?.skills?.length > 0 ? (
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                    {user.skills.map((skill, i) => (
                      <span key={i} style={{ background: '#e0f2fe', color: '#0369a1', padding: '4px 12px', borderRadius: '20px', fontSize: '12px', fontWeight: '500' }}>{skill}</span>
                    ))}
                  </div>
                ) : (
                  <p style={{ color: '#94a3b8', fontSize: '14px' }}>No skills added yet. Go to My Profile to add your skills.</p>
                )}
              </div>
            </div>
          </div>
        )}
        {activePage === 'resume' && <ResumeAnalyzer />}
        {activePage === 'github' && <div style={{ padding: '32px' }}><GitHubAnalyzer /></div>}
        {activePage === 'score' && <InternshipScore />}
        {activePage === 'analytics' && <Analytics />}
        {activePage === 'recommendations' && <Recommendations />}
        {activePage === 'progress' && <ProgressTracker />}
        {activePage === 'profile' && <Profile />}
      </div>
    </div>
  )
}
