import { useState, useEffect } from 'react'
import API from '../services/api'

const GitHubAnalyzer = () => {
  const [username, setUsername] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [data, setData] = useState(null)

  useEffect(() => {
    const saved = localStorage.getItem('githubResult')
    if (saved) {
      setData(JSON.parse(saved))
    }
  }, [])

  const handleAnalyze = async () => {
    if (!username.trim()) {
      setError('Please enter a GitHub username')
      return
    }
    setError('')
    setLoading(true)
    setData(null)
    try {
      const res = await API.post('/github/analyze', { username: username.trim() })
      setData(res.data.data)
      localStorage.setItem('githubResult', JSON.stringify(res.data.data))
      localStorage.setItem('githubScore', res.data.data.score)
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to analyze GitHub profile')
    } finally {
      setLoading(false)
    }
  }

  const scoreColor = (score) => {
    if (score >= 70) return '#10B981'
    if (score >= 40) return '#F59E0B'
    return '#EF4444'
  }

  const card = {
    background: '#fff',
    borderRadius: '16px',
    padding: '24px',
    boxShadow: '0 2px 12px rgba(0,0,0,0.06)',
  }

  return (
    <div>
      <div style={{ ...card, marginBottom: '24px' }}>
        <div style={{ fontSize: '15px', fontWeight: '700', color: '#0A1F44', marginBottom: '4px' }}>
          GitHub Profile Analyzer
        </div>
        <div style={{ fontSize: '13px', color: '#94A3B8', marginBottom: '20px' }}>
          Enter a GitHub username to analyze their profile and repositories
        </div>
        <div style={{ display: 'flex', gap: '12px' }}>
          <input
            type="text"
            value={username}
            onChange={(e) => { setUsername(e.target.value); setError('') }}
            onKeyDown={(e) => e.key === 'Enter' && handleAnalyze()}
            placeholder="Enter GitHub username (e.g. torvalds)"
            style={{
              flex: 1, padding: '12px 16px',
              border: '1.5px solid #E2E8F0', borderRadius: '10px',
              fontSize: '14px', color: '#0A1F44', outline: 'none',
            }}
          />
          <button
            onClick={handleAnalyze}
            disabled={loading}
            style={{
              padding: '12px 28px',
              background: loading ? '#94A3B8' : '#0A1F44',
              color: '#fff', border: 'none', borderRadius: '10px',
              fontSize: '14px', fontWeight: '600',
              cursor: loading ? 'not-allowed' : 'pointer',
            }}
          >
            {loading ? 'Analyzing...' : 'Analyze'}
          </button>
        </div>
        {error && (
          <div style={{
            marginTop: '12px', padding: '10px 14px',
            background: 'rgba(239,68,68,0.08)',
            border: '1px solid rgba(239,68,68,0.2)',
            borderRadius: '8px', fontSize: '13px', color: '#EF4444',
          }}>
            {error}
          </div>
        )}
      </div>

      {loading && (
        <div style={{ ...card, textAlign: 'center', padding: '48px' }}>
          <div style={{ fontSize: '14px', color: '#4B6CB7' }}>Fetching GitHub data...</div>
        </div>
      )}

      {data && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
            <div style={card}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '20px' }}>
                <img src={data.profile.avatar} alt="avatar"
                  style={{ width: '64px', height: '64px', borderRadius: '50%' }} />
                <div>
                  <div style={{ fontSize: '18px', fontWeight: '700', color: '#0A1F44' }}>
                    {data.profile.name || data.profile.username}
                  </div>
                  <div style={{ fontSize: '13px', color: '#4B6CB7' }}>@{data.profile.username}</div>
                  {data.profile.bio && (
                    <div style={{ fontSize: '12px', color: '#94A3B8', marginTop: '4px' }}>
                      {data.profile.bio}
                    </div>
                  )}
                </div>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: '12px' }}>
                {[
                  { label: 'Repos', value: data.profile.publicRepos },
                  { label: 'Followers', value: data.profile.followers },
                  { label: 'Following', value: data.profile.following },
                ].map((s, i) => (
                  <div key={i} style={{
                    background: '#F8FAFC', borderRadius: '10px',
                    padding: '14px', textAlign: 'center',
                  }}>
                    <div style={{ fontSize: '22px', fontWeight: '700', color: '#0A1F44' }}>{s.value}</div>
                    <div style={{ fontSize: '11px', color: '#94A3B8', marginTop: '2px' }}>{s.label}</div>
                  </div>
                ))}
              </div>
            </div>

            <div style={{ ...card, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
              <div style={{ fontSize: '13px', color: '#94A3B8', marginBottom: '16px', fontWeight: '500' }}>
                GitHub Score
              </div>
              <div style={{
                width: '120px', height: '120px', borderRadius: '50%',
                border: '8px solid ' + scoreColor(data.score),
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                marginBottom: '16px',
              }}>
                <div>
                  <div style={{ fontSize: '36px', fontWeight: '800', color: scoreColor(data.score), textAlign: 'center', lineHeight: 1 }}>
                    {data.score}
                  </div>
                  <div style={{ fontSize: '12px', color: '#94A3B8', textAlign: 'center' }}>/100</div>
                </div>
              </div>
              <div style={{ fontSize: '13px', fontWeight: '600', color: scoreColor(data.score) }}>
                {data.score >= 70 ? 'Strong Profile' : data.score >= 40 ? 'Average Profile' : 'Needs Improvement'}
              </div>
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: '16px' }}>
            {[
              { label: 'Total Repos', value: data.stats.totalRepos },
              { label: 'Total Stars', value: data.stats.totalStars },
              { label: 'Total Forks', value: data.stats.totalForks },
              { label: 'Languages', value: data.stats.topLanguages.length },
            ].map((s, i) => (
              <div key={i} style={{
                background: '#fff', borderRadius: '14px', padding: '20px',
                textAlign: 'center', boxShadow: '0 2px 8px rgba(0,0,0,0.05)',
                borderLeft: '4px solid #38BDF8',
              }}>
                <div style={{ fontSize: '28px', fontWeight: '700', color: '#0A1F44' }}>{s.value}</div>
                <div style={{ fontSize: '12px', color: '#94A3B8', marginTop: '4px' }}>{s.label}</div>
              </div>
            ))}
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '20px' }}>
            <div style={card}>
              <div style={{ fontSize: '14px', fontWeight: '700', color: '#0A1F44', marginBottom: '16px' }}>
                Top Languages
              </div>
              {data.stats.topLanguages.map((l, i) => {
                const colors = ['#6366F1', '#EC4899', '#10B981', '#F59E0B', '#38BDF8']
                const max = data.stats.topLanguages[0]?.count || 1
                return (
                  <div key={i} style={{ marginBottom: '14px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}>
                      <span style={{ fontSize: '13px', color: '#0A1F44', fontWeight: '500' }}>{l.language}</span>
                      <span style={{ fontSize: '12px', color: '#94A3B8' }}>{l.count} repos</span>
                    </div>
                    <div style={{ background: '#F1F5F9', borderRadius: '99px', height: '6px' }}>
                      <div style={{
                        background: colors[i % colors.length],
                        borderRadius: '99px', height: '6px',
                        width: Math.round((l.count / max) * 100) + '%',
                      }} />
                    </div>
                  </div>
                )
              })}
            </div>

            <div style={card}>
              <div style={{ fontSize: '14px', fontWeight: '700', color: '#0A1F44', marginBottom: '16px' }}>
                Top Repositories
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {data.topRepos.map((repo, i) => (
                  <div key={i} style={{
                    padding: '14px 16px', background: '#F8FAFC', borderRadius: '10px',
                    display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                  }}>
                    <div>
                      <a href={repo.url} target="_blank" rel="noreferrer"
                        style={{ fontSize: '13px', fontWeight: '600', color: '#0A1F44', textDecoration: 'none' }}>
                        {repo.name}
                      </a>
                      {repo.description && (
                        <div style={{ fontSize: '11px', color: '#94A3B8', marginTop: '2px' }}>
                          {repo.description.slice(0, 60)}{repo.description.length > 60 ? '...' : ''}
                        </div>
                      )}
                    </div>
                    <div style={{ display: 'flex', gap: '12px', flexShrink: 0 }}>
                      {repo.language && (
                        <span style={{ fontSize: '11px', color: '#6366F1', background: '#EEF2FF', padding: '3px 8px', borderRadius: '99px' }}>
                          {repo.language}
                        </span>
                      )}
                      <span style={{ fontSize: '12px', color: '#94A3B8' }}>★ {repo.stars}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default GitHubAnalyzer