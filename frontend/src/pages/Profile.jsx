import { useState, useEffect } from 'react'
import { useAuth } from '../context/AuthContext'
import { updateProfile, changePassword } from '../services/api'

export default function Profile() {
  const { user, setUser } = useAuth()

  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [githubUsername, setGithubUsername] = useState('')
  const [college, setCollege] = useState('')
  const [yearOfStudy, setYearOfStudy] = useState('')
  const [linkedinUrl, setLinkedinUrl] = useState('')
  const [skills, setSkills] = useState([])
  const [skillInput, setSkillInput] = useState('')
  const [profileMsg, setProfileMsg] = useState({ text: '', type: '' })
  const [profileLoading, setProfileLoading] = useState(false)

  const [currentPassword, setCurrentPassword] = useState('')
  const [newPassword, setNewPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [passMsg, setPassMsg] = useState({ text: '', type: '' })
  const [passLoading, setPassLoading] = useState(false)

  const resumeScore = parseInt(localStorage.getItem('resumeScore') || '0')
  const githubScore = parseInt(localStorage.getItem('githubScore') || '0')
  const overallScore = Math.round((resumeScore * 0.6) + (githubScore * 0.4))

  useEffect(() => {
    if (user) {
      setName(user.name || '')
      setEmail(user.email || '')
      setGithubUsername(user.githubUsername || '')
      setCollege(user.college || '')
      setYearOfStudy(user.yearOfStudy || '')
      setLinkedinUrl(user.linkedinUrl || '')
      setSkills(user.skills || [])
    }
  }, [user])

  const addSkill = (e) => {
    if (e.key === 'Enter' && skillInput.trim()) {
      const trimmed = skillInput.trim()
      if (!skills.includes(trimmed)) setSkills([...skills, trimmed])
      setSkillInput('')
    }
  }

  const removeSkill = (skill) => setSkills(skills.filter(s => s !== skill))

  const handleProfileSave = async () => {
    setProfileLoading(true)
    setProfileMsg({ text: '', type: '' })
    try {
      const res = await updateProfile({ name, githubUsername, college, yearOfStudy, linkedinUrl, skills })
      setProfileMsg({ text: 'Profile updated successfully', type: 'success' })
      if (setUser) setUser(res.data.data)
    } catch (err) {
      setProfileMsg({ text: err.response?.data?.message || 'Update failed', type: 'error' })
    } finally {
      setProfileLoading(false)
    }
  }

  const handleChangePassword = async () => {
    setPassMsg({ text: '', type: '' })
    if (newPassword !== confirmPassword) {
      setPassMsg({ text: 'New passwords do not match', type: 'error' })
      return
    }
    if (newPassword.length < 6) {
      setPassMsg({ text: 'Password must be at least 6 characters', type: 'error' })
      return
    }
    setPassLoading(true)
    try {
      await changePassword({ currentPassword, newPassword })
      setPassMsg({ text: 'Password updated successfully', type: 'success' })
      setCurrentPassword('')
      setNewPassword('')
      setConfirmPassword('')
    } catch (err) {
      setPassMsg({ text: err.response?.data?.message || 'Password update failed', type: 'error' })
    } finally {
      setPassLoading(false)
    }
  }

  const getPasswordStrength = (pwd) => {
    if (pwd.length === 0) return { label: '', bars: 0, color: '' }
    if (pwd.length < 6) return { label: 'Too short', bars: 1, color: '#ef4444' }
    if (pwd.length < 8) return { label: 'Weak', bars: 2, color: '#f59e0b' }
    if (/[A-Z]/.test(pwd) && /[0-9]/.test(pwd) && pwd.length >= 8) return { label: 'Strong', bars: 4, color: '#22c55e' }
    return { label: 'Medium', bars: 3, color: '#f59e0b' }
  }

  const strength = getPasswordStrength(newPassword)

  const inputStyle = {
    width: '100%',
    padding: '9px 12px',
    background: '#f8fafc',
    border: '1px solid #e2e8f0',
    borderRadius: '8px',
    fontSize: '14px',
    color: '#0A1F44',
    outline: 'none',
    boxSizing: 'border-box'
  }

  const labelStyle = {
    fontSize: '11px',
    color: '#94a3b8',
    marginBottom: '4px',
    display: 'block',
    letterSpacing: '0.04em'
  }

  const msgStyle = (type) => ({
    padding: '10px 14px',
    borderRadius: '8px',
    fontSize: '13px',
    marginBottom: '12px',
    background: type === 'success' ? '#dcfce7' : '#fee2e2',
    color: type === 'success' ? '#166534' : '#dc2626',
    border: '1px solid ' + (type === 'success' ? '#bbf7d0' : '#fecaca')
  })

  const joinDate = user?.createdAt
    ? new Date(user.createdAt).toLocaleDateString('en-IN', { month: 'long', year: 'numeric' })
    : 'Recently'

  const initials = name ? name.charAt(0).toUpperCase() : 'U'

  return (
    <div style={{ padding: '32px', background: '#F0F4FF', minHeight: '100vh', fontFamily: 'Segoe UI, sans-serif' }}>

      {/* Banner */}
      <div style={{ background: '#0A1F44', borderRadius: '16px', height: '100px', position: 'relative', marginBottom: '56px' }}>

        {/* Badges inside banner top right */}
        <div style={{ position: 'absolute', right: '20px', top: '16px', display: 'flex', gap: '8px' }}>
          <span style={{
            display: 'inline-flex', alignItems: 'center', gap: '5px',
            fontSize: '11px', padding: '4px 12px', borderRadius: '99px',
            background: 'rgba(34,197,94,0.2)', color: '#4ade80', fontWeight: '600'
          }}>
            <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#22c55e', display: 'inline-block' }}></span>
            Active
          </span>
          <span style={{
            fontSize: '11px', padding: '4px 12px', borderRadius: '99px',
            background: 'rgba(99,102,241,0.3)', color: '#c7d2fe', fontWeight: '600'
          }}>
            Student
          </span>
        </div>

        {/* Avatar + name below banner */}
        <div style={{ position: 'absolute', left: '28px', bottom: '-44px', display: 'flex', alignItems: 'flex-end', gap: '16px' }}>
          <div style={{
            width: '80px', height: '80px', borderRadius: '50%',
            background: '#6366f1', border: '4px solid #F0F4FF',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: '30px', fontWeight: '700', color: '#fff',
            flexShrink: 0
          }}>
            {initials}
          </div>
          <div style={{ paddingBottom: '4px' }}>
            <p style={{ fontSize: '20px', fontWeight: '700', color: '#0A1F44', margin: '0 0 2px' }}>
              {name || 'Your Name'}
            </p>
            <p style={{ fontSize: '13px', color: '#64748b', margin: 0 }}>
              {college || 'Student'}{yearOfStudy ? ' — ' + yearOfStudy : ''}
            </p>
          </div>
        </div>
      </div>

      {/* Score bar */}
      <div style={{
        background: 'white', borderRadius: '12px', padding: '20px',
        boxShadow: '0 2px 8px rgba(0,0,0,0.05)', marginBottom: '20px',
        display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)'
      }}>
        {[
          { label: 'Resume score', value: resumeScore, color: '#6366f1', bg: '#eef2ff', border: true },
          { label: 'GitHub score', value: githubScore, color: '#10B981', bg: '#d1fae5', border: true },
          { label: 'Readiness score', value: overallScore, color: '#f59e0b', bg: '#fef9c3', border: false }
        ].map((s, i) => (
          <div key={i} style={{
            textAlign: 'center', padding: '8px 16px',
            borderRight: s.border ? '1px solid #f1f5f9' : 'none'
          }}>
            <div style={{ fontSize: '11px', color: '#94a3b8', marginBottom: '6px' }}>{s.label}</div>
            <div style={{ fontSize: '24px', fontWeight: '700', color: s.color }}>{s.value}</div>
            <div style={{ height: '4px', background: s.bg, borderRadius: '99px', marginTop: '8px' }}>
              <div style={{ height: '4px', width: s.value + '%', background: s.color, borderRadius: '99px' }} />
            </div>
          </div>
        ))}
      </div>

      {/* Main grid */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>

        {/* Left — Personal info */}
        <div>
          <div style={{ background: 'white', borderRadius: '12px', padding: '24px', boxShadow: '0 2px 8px rgba(0,0,0,0.05)', marginBottom: '20px' }}>
            <p style={{ fontSize: '14px', fontWeight: '700', color: '#0A1F44', margin: '0 0 16px' }}>Personal info</p>

            {profileMsg.text && (
              <div style={msgStyle(profileMsg.type)}>{profileMsg.text}</div>
            )}

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', marginBottom: '12px' }}>
              <div>
                <label style={labelStyle}>FULL NAME</label>
                <input
                  value={name}
                  onChange={e => setName(e.target.value)}
                  style={inputStyle}
                  placeholder="Your name"
                />
              </div>
              <div>
                <label style={labelStyle}>EMAIL</label>
                <input
                  value={email}
                  disabled
                  style={{ ...inputStyle, background: '#f1f5f9', color: '#94a3b8', cursor: 'not-allowed' }}
                />
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', marginBottom: '12px' }}>
              <div>
                <label style={labelStyle}>GITHUB USERNAME</label>
                <input
                  value={githubUsername}
                  onChange={e => setGithubUsername(e.target.value)}
                  style={inputStyle}
                  placeholder="e.g. narmatha-dev"
                />
              </div>
              <div>
                <label style={labelStyle}>COLLEGE / UNIVERSITY</label>
                <input
                  value={college}
                  onChange={e => setCollege(e.target.value)}
                  style={inputStyle}
                  placeholder="e.g. Anna University"
                />
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', marginBottom: '12px' }}>
              <div>
                <label style={labelStyle}>YEAR OF STUDY</label>
                <select
                  value={yearOfStudy}
                  onChange={e => setYearOfStudy(e.target.value)}
                  style={inputStyle}
                >
                  <option value="">Select year</option>
                  <option value="1st Year">1st Year</option>
                  <option value="2nd Year">2nd Year</option>
                  <option value="3rd Year">3rd Year</option>
                  <option value="4th Year">4th Year</option>
                  <option value="Graduated">Graduated</option>
                </select>
              </div>
              <div>
                <label style={labelStyle}>LINKEDIN URL</label>
                <input
                  value={linkedinUrl}
                  onChange={e => setLinkedinUrl(e.target.value)}
                  style={inputStyle}
                  placeholder="linkedin.com/in/yourname"
                />
              </div>
            </div>

            <div style={{ marginBottom: '16px' }}>
              <label style={labelStyle}>SKILLS (press Enter to add)</label>
              <input
                value={skillInput}
                onChange={e => setSkillInput(e.target.value)}
                onKeyDown={addSkill}
                style={inputStyle}
                placeholder="e.g. React, Python, SQL"
              />
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginTop: '8px' }}>
                {skills.map((skill, i) => (
                  <span key={i} style={{
                    display: 'inline-flex', alignItems: 'center', gap: '6px',
                    background: '#eef2ff', color: '#3C3489',
                    fontSize: '12px', padding: '4px 10px',
                    borderRadius: '99px', fontWeight: '500'
                  }}>
                    {skill}
                    <span
                      onClick={() => removeSkill(skill)}
                      style={{ cursor: 'pointer', fontSize: '14px', lineHeight: 1, color: '#6366f1', fontWeight: '700' }}
                    >
                      x
                    </span>
                  </span>
                ))}
              </div>
            </div>

            <div style={{ display: 'flex', gap: '8px' }}>
              <button
                onClick={handleProfileSave}
                disabled={profileLoading}
                style={{
                  padding: '10px 20px',
                  background: profileLoading ? '#94a3b8' : '#6366f1',
                  color: '#fff', border: 'none', borderRadius: '8px',
                  fontSize: '13px', fontWeight: '600',
                  cursor: profileLoading ? 'not-allowed' : 'pointer'
                }}
              >
                {profileLoading ? 'Saving...' : 'Save changes'}
              </button>
              <button
                onClick={() => {
                  if (user) {
                    setName(user.name || '')
                    setGithubUsername(user.githubUsername || '')
                    setCollege(user.college || '')
                    setYearOfStudy(user.yearOfStudy || '')
                    setLinkedinUrl(user.linkedinUrl || '')
                    setSkills(user.skills || [])
                  }
                  setProfileMsg({ text: '', type: '' })
                }}
                style={{
                  padding: '10px 20px', background: 'transparent',
                  color: '#64748b', border: '1px solid #e2e8f0',
                  borderRadius: '8px', fontSize: '13px', fontWeight: '600',
                  cursor: 'pointer'
                }}
              >
                Cancel
              </button>
            </div>
          </div>
        </div>

        {/* Right — Change password + Recent activity */}
        <div>
          <div style={{ background: 'white', borderRadius: '12px', padding: '24px', boxShadow: '0 2px 8px rgba(0,0,0,0.05)', marginBottom: '20px' }}>
            <p style={{ fontSize: '14px', fontWeight: '700', color: '#0A1F44', margin: '0 0 16px' }}>Change password</p>

            {passMsg.text && (
              <div style={msgStyle(passMsg.type)}>{passMsg.text}</div>
            )}

            <div style={{ marginBottom: '12px' }}>
              <label style={labelStyle}>CURRENT PASSWORD</label>
              <input
                type="password"
                value={currentPassword}
                onChange={e => setCurrentPassword(e.target.value)}
                style={inputStyle}
                placeholder="Enter current password"
              />
            </div>

            <div style={{ marginBottom: '12px' }}>
              <label style={labelStyle}>NEW PASSWORD</label>
              <input
                type="password"
                value={newPassword}
                onChange={e => setNewPassword(e.target.value)}
                style={inputStyle}
                placeholder="Min 6 characters"
              />
              {newPassword.length > 0 && (
                <div style={{ marginTop: '8px' }}>
                  <div style={{ display: 'flex', gap: '4px', marginBottom: '4px' }}>
                    {[1, 2, 3, 4].map(i => (
                      <div key={i} style={{
                        flex: 1, height: '3px', borderRadius: '99px',
                        background: i <= strength.bars ? strength.color : '#e2e8f0'
                      }} />
                    ))}
                  </div>
                  <p style={{ fontSize: '11px', color: strength.color, margin: 0 }}>{strength.label}</p>
                </div>
              )}
            </div>

            <div style={{ marginBottom: '16px' }}>
              <label style={labelStyle}>CONFIRM NEW PASSWORD</label>
              <input
                type="password"
                value={confirmPassword}
                onChange={e => setConfirmPassword(e.target.value)}
                style={inputStyle}
                placeholder="Repeat new password"
              />
              {confirmPassword.length > 0 && (
                <p style={{ fontSize: '11px', margin: '4px 0 0', color: confirmPassword === newPassword ? '#22c55e' : '#ef4444' }}>
                  {confirmPassword === newPassword ? 'Passwords match' : 'Passwords do not match'}
                </p>
              )}
            </div>

            <button
              onClick={handleChangePassword}
              disabled={passLoading}
              style={{
                padding: '10px 20px',
                background: passLoading ? '#94a3b8' : '#0A1F44',
                color: '#fff', border: 'none', borderRadius: '8px',
                fontSize: '13px', fontWeight: '600',
                cursor: passLoading ? 'not-allowed' : 'pointer'
              }}
            >
              {passLoading ? 'Updating...' : 'Update password'}
            </button>
          </div>

          {/* Recent activity */}
          <div style={{ background: 'white', borderRadius: '12px', padding: '24px', boxShadow: '0 2px 8px rgba(0,0,0,0.05)' }}>
            <p style={{ fontSize: '14px', fontWeight: '700', color: '#0A1F44', margin: '0 0 16px' }}>Recent activity</p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {[
                { dot: '#6366f1', title: 'Resume analyzed', sub: resumeScore > 0 ? 'Score: ' + resumeScore : 'Not analyzed yet' },
                { dot: '#10B981', title: 'GitHub analyzed', sub: githubScore > 0 ? 'Score: ' + githubScore : 'Not analyzed yet' },
                { dot: '#f59e0b', title: 'Account created', sub: joinDate }
              ].map((a, i) => (
                <div key={i} style={{ display: 'flex', gap: '10px', alignItems: 'flex-start' }}>
                  <div style={{
                    width: '8px', height: '8px', borderRadius: '50%',
                    background: a.dot, flexShrink: 0, marginTop: '4px'
                  }} />
                  <div>
                    <p style={{ fontSize: '13px', color: '#0A1F44', margin: 0, fontWeight: '600' }}>{a.title}</p>
                    <p style={{ fontSize: '11px', color: '#94a3b8', margin: 0 }}>{a.sub}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>
    </div>
  )
}