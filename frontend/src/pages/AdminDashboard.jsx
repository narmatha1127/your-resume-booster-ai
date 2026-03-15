import { useState, useEffect } from 'react'
import { useAuth } from '../context/AuthContext'
import API from '../services/api'

export default function AdminDashboard() {
  const { user } = useAuth()
  const [users, setUsers] = useState([])
  const [stats, setStats] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [search, setSearch] = useState('')
  const [deleteConfirm, setDeleteConfirm] = useState(null)
  const [activeTab, setActiveTab] = useState('overview')

  useEffect(() => {
    fetchAll()
  }, [])

  const fetchAll = async () => {
    setLoading(true)
    try {
      const [usersRes, statsRes] = await Promise.all([
        API.get('/admin/users'),
        API.get('/admin/stats')
      ])
      setUsers(usersRes.data.data)
      setStats(statsRes.data.data)
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load admin data')
    } finally {
      setLoading(false)
    }
  }

  const handleDelete = async (id) => {
    try {
      await API.delete('/admin/users/' + id)
      setUsers(prev => prev.filter(u => u._id !== id))
      setDeleteConfirm(null)
    } catch (err) {
      alert(err.response?.data?.message || 'Delete failed')
    }
  }

  const handleToggleAdmin = async (id) => {
    try {
      const res = await API.put('/admin/users/' + id + '/toggle-admin')
      setUsers(prev => prev.map(u => u._id === id ? { ...u, isAdmin: res.data.data.isAdmin } : u))
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to update')
    }
  }

  const filtered = users.filter(u =>
    u.name.toLowerCase().includes(search.toLowerCase()) ||
    u.email.toLowerCase().includes(search.toLowerCase()) ||
    (u.college || '').toLowerCase().includes(search.toLowerCase())
  )

  const formatDate = (date) => new Date(date).toLocaleDateString('en-IN', {
    day: 'numeric', month: 'short', year: 'numeric'
  })

  if (!user?.isAdmin) {
    return (
      <div style={{ padding: '32px', display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '60vh' }}>
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '48px', marginBottom: '16px' }}>🔒</div>
          <h2 style={{ color: '#0A1F44', marginBottom: '8px' }}>Admin Access Required</h2>
          <p style={{ color: '#64748b' }}>You do not have permission to view this page.</p>
        </div>
      </div>
    )
  }

  if (loading) {
    return (
      <div style={{ padding: '32px', display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '60vh' }}>
        <p style={{ color: '#64748b' }}>Loading admin data...</p>
      </div>
    )
  }

  if (error) {
    return (
      <div style={{ padding: '32px' }}>
        <div style={{ background: '#fee2e2', border: '1px solid #fecaca', borderRadius: '12px', padding: '16px', color: '#dc2626' }}>
          {error}
        </div>
      </div>
    )
  }

  const card = {
    background: 'white',
    borderRadius: '12px',
    padding: '24px',
    boxShadow: '0 2px 8px rgba(0,0,0,0.05)'
  }

  return (
    <div style={{ padding: '32px', background: '#F0F4FF', minHeight: '100vh', fontFamily: 'Segoe UI, sans-serif' }}>

      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '4px' }}>
        <h1 style={{ fontSize: '28px', fontWeight: '700', color: '#0A1F44', margin: 0 }}>Admin Dashboard</h1>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <span style={{ background: '#fee2e2', color: '#dc2626', fontSize: '11px', padding: '4px 12px', borderRadius: '99px', fontWeight: '700' }}>
            ADMIN
          </span>
          <span style={{ fontSize: '13px', color: '#64748b' }}>{user?.name}</span>
        </div>
      </div>
      <p style={{ color: '#64748b', marginBottom: '24px' }}>Manage users and monitor platform activity</p>

      {/* Tabs */}
      <div style={{ display: 'flex', gap: '4px', marginBottom: '24px', borderBottom: '1px solid #e2e8f0' }}>
        {['overview', 'users'].map(tab => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            style={{
              padding: '10px 20px', border: 'none', background: 'transparent',
              cursor: 'pointer', fontSize: '14px', fontWeight: '600',
              color: activeTab === tab ? '#6366f1' : '#64748b',
              borderBottom: activeTab === tab ? '2px solid #6366f1' : '2px solid transparent',
              textTransform: 'capitalize'
            }}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Overview tab */}
      {activeTab === 'overview' && (
        <div>
          {/* Stat cards */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '16px', marginBottom: '24px' }}>
            {[
              { label: 'Total Users', value: stats?.totalUsers || 0, color: '#6366f1', bg: 'linear-gradient(135deg, #6366f1, #8b5cf6)' },
              { label: 'New This Month', value: stats?.newThisMonth || 0, color: '#10B981', bg: 'linear-gradient(135deg, #10B981, #059669)' },
              { label: 'With Skills', value: stats?.withSkills || 0, color: '#f59e0b', bg: 'linear-gradient(135deg, #f59e0b, #d97706)' },
              { label: 'With College', value: stats?.withCollege || 0, color: '#0ea5e9', bg: 'linear-gradient(135deg, #0ea5e9, #38BDF8)' },
            ].map((s, i) => (
              <div key={i} style={{ background: s.bg, borderRadius: '14px', padding: '24px', color: 'white' }}>
                <div style={{ fontSize: '36px', fontWeight: '800', marginBottom: '4px' }}>{s.value}</div>
                <div style={{ fontSize: '13px', opacity: 0.85 }}>{s.label}</div>
              </div>
            ))}
          </div>

          {/* Recent users */}
          <div style={card}>
            <p style={{ fontSize: '14px', fontWeight: '700', color: '#0A1F44', margin: '0 0 16px' }}>
              Recent Signups
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {users.slice(0, 5).map((u, i) => (
                <div key={i} style={{
                  display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                  padding: '12px 14px', background: '#f8fafc', borderRadius: '10px'
                }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <div style={{
                      width: '36px', height: '36px', borderRadius: '50%',
                      background: '#6366f1', display: 'flex', alignItems: 'center',
                      justifyContent: 'center', fontSize: '14px', fontWeight: '700', color: 'white'
                    }}>
                      {u.name.charAt(0).toUpperCase()}
                    </div>
                    <div>
                      <p style={{ fontSize: '13px', fontWeight: '600', color: '#0A1F44', margin: 0 }}>{u.name}</p>
                      <p style={{ fontSize: '11px', color: '#94a3b8', margin: 0 }}>{u.email}</p>
                    </div>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    {u.isAdmin && (
                      <span style={{ background: '#fee2e2', color: '#dc2626', fontSize: '10px', padding: '2px 8px', borderRadius: '99px', fontWeight: '700' }}>
                        ADMIN
                      </span>
                    )}
                    <span style={{ fontSize: '11px', color: '#94a3b8' }}>{formatDate(u.createdAt)}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Users tab */}
      {activeTab === 'users' && (
        <div>

          {/* Search */}
          <div style={{ marginBottom: '16px' }}>
            <input
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Search by name, email or college..."
              style={{
                width: '100%', padding: '12px 16px',
                border: '1px solid #e2e8f0', borderRadius: '10px',
                fontSize: '14px', color: '#0A1F44', outline: 'none',
                background: 'white', boxSizing: 'border-box'
              }}
            />
          </div>

          <div style={{ ...card, padding: '0', overflow: 'hidden' }}>
            {/* Table header */}
            <div style={{
              display: 'grid',
              gridTemplateColumns: '2fr 2fr 1.5fr 1fr 1fr 1fr',
              padding: '12px 20px',
              background: '#f8fafc',
              borderBottom: '1px solid #e2e8f0'
            }}>
              {['User', 'Email', 'College', 'Year', 'Joined', 'Actions'].map((h, i) => (
                <span key={i} style={{ fontSize: '11px', fontWeight: '700', color: '#94a3b8', letterSpacing: '0.06em' }}>
                  {h.toUpperCase()}
                </span>
              ))}
            </div>

            {/* Table rows */}
            {filtered.map((u, i) => (
              <div
                key={u._id}
                style={{
                  display: 'grid',
                  gridTemplateColumns: '2fr 2fr 1.5fr 1fr 1fr 1fr',
                  padding: '14px 20px',
                  borderBottom: i < filtered.length - 1 ? '1px solid #f1f5f9' : 'none',
                  alignItems: 'center',
                  background: u._id === user?._id ? '#fefce8' : 'white'
                }}
              >
                {/* Name */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <div style={{
                    width: '32px', height: '32px', borderRadius: '50%',
                    background: u.isAdmin ? '#fee2e2' : '#eef2ff',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: '12px', fontWeight: '700',
                    color: u.isAdmin ? '#dc2626' : '#6366f1'
                  }}>
                    {u.name.charAt(0).toUpperCase()}
                  </div>
                  <div>
                    <p style={{ fontSize: '13px', fontWeight: '600', color: '#0A1F44', margin: 0 }}>
                      {u.name}
                      {u._id === user?._id && (
                        <span style={{ fontSize: '10px', color: '#6366f1', marginLeft: '6px' }}>(you)</span>
                      )}
                    </p>
                    {u.isAdmin && (
                      <span style={{ fontSize: '10px', background: '#fee2e2', color: '#dc2626', padding: '1px 6px', borderRadius: '99px', fontWeight: '700' }}>
                        ADMIN
                      </span>
                    )}
                  </div>
                </div>

                {/* Email */}
                <p style={{ fontSize: '12px', color: '#64748b', margin: 0, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                  {u.email}
                </p>

                {/* College */}
                <p style={{ fontSize: '12px', color: '#64748b', margin: 0 }}>
                  {u.college || '—'}
                </p>

                {/* Year */}
                <p style={{ fontSize: '12px', color: '#64748b', margin: 0 }}>
                  {u.yearOfStudy || '—'}
                </p>

                {/* Joined */}
                <p style={{ fontSize: '12px', color: '#94a3b8', margin: 0 }}>
                  {formatDate(u.createdAt)}
                </p>

                {/* Actions */}
                <div style={{ display: 'flex', gap: '6px' }}>
                  {u._id !== user?._id && (
                    <>
                      <button
                        onClick={() => handleToggleAdmin(u._id)}
                        title={u.isAdmin ? 'Remove admin' : 'Make admin'}
                        style={{
                          padding: '5px 8px',
                          background: u.isAdmin ? '#fee2e2' : '#eef2ff',
                          border: 'none', borderRadius: '6px',
                          cursor: 'pointer', fontSize: '12px'
                        }}
                      >
                        {u.isAdmin ? '👑' : '☆'}
                      </button>
                      <button
                        onClick={() => setDeleteConfirm(u._id)}
                        style={{
                          padding: '5px 8px',
                          background: '#fee2e2',
                          border: 'none', borderRadius: '6px',
                          cursor: 'pointer', fontSize: '12px', color: '#dc2626'
                        }}
                      >
                        ✕
                      </button>
                    </>
                  )}
                </div>
              </div>
            ))}

            {filtered.length === 0 && (
              <div style={{ padding: '32px', textAlign: 'center', color: '#94a3b8', fontSize: '14px' }}>
                No users found
              </div>
            )}
          </div>

          <p style={{ fontSize: '12px', color: '#94a3b8', marginTop: '8px' }}>
            Showing {filtered.length} of {users.length} users
          </p>
        </div>
      )}

      {/* Delete confirm modal */}
      {deleteConfirm && (
        <div style={{
          position: 'fixed', inset: 0,
          background: 'rgba(0,0,0,0.4)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          zIndex: 999
        }}>
          <div style={{
            background: 'white', borderRadius: '16px', padding: '32px',
            maxWidth: '400px', width: '90%', textAlign: 'center'
          }}>
            <div style={{ fontSize: '40px', marginBottom: '12px' }}>⚠️</div>
            <h3 style={{ color: '#0A1F44', margin: '0 0 8px' }}>Delete this user?</h3>
            <p style={{ color: '#64748b', fontSize: '14px', margin: '0 0 24px' }}>
              This action cannot be undone. All data for this user will be permanently deleted.
            </p>
            <div style={{ display: 'flex', gap: '10px', justifyContent: 'center' }}>
              <button
                onClick={() => setDeleteConfirm(null)}
                style={{
                  padding: '10px 24px', background: '#f1f5f9',
                  color: '#64748b', border: 'none', borderRadius: '8px',
                  fontSize: '14px', fontWeight: '600', cursor: 'pointer'
                }}
              >
                Cancel
              </button>
              <button
                onClick={() => handleDelete(deleteConfirm)}
                style={{
                  padding: '10px 24px', background: '#ef4444',
                  color: 'white', border: 'none', borderRadius: '8px',
                  fontSize: '14px', fontWeight: '600', cursor: 'pointer'
                }}
              >
                Delete User
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  )
}