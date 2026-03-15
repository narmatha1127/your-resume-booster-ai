import { useState, useEffect } from 'react'

export default function InternshipScore() {
  const [resumeScore, setResumeScore] = useState(0)
  const [githubScore, setGithubScore] = useState(0)
  const [overallScore, setOverallScore] = useState(0)
  const [breakdown, setBreakdown] = useState([])

  useEffect(() => {
    loadScores()
  }, [])

  const loadScores = () => {
    const resume = parseInt(localStorage.getItem('resumeScore') || '0')
    const github = parseInt(localStorage.getItem('githubScore') || '0')
    setResumeScore(resume)
    setGithubScore(github)
    const overall = Math.round((resume * 0.6) + (github * 0.4))
    setOverallScore(overall)
    setBreakdown([
      { label: 'Resume Quality', score: resume, weight: '60%', color: '#6366f1' },
      { label: 'GitHub Activity', score: github, weight: '40%', color: '#22c55e' },
    ])
  }

  const getScoreColor = (score) => {
    if (score >= 75) return '#22c55e'
    if (score >= 50) return '#f59e0b'
    return '#ef4444'
  }

  const getScoreLabel = (score) => {
    if (score >= 75) return 'Internship Ready'
    if (score >= 50) return 'Almost Ready'
    return 'Needs Improvement'
  }

  const getScoreBg = (score) => {
    if (score >= 75) return '#dcfce7'
    if (score >= 50) return '#fef9c3'
    return '#fee2e2'
  }

  const categories = [
    {
      title: 'Technical Skills',
      description: 'Programming languages, frameworks and tools',
      tip: 'Add Python, JavaScript, React, Node.js to your resume',
      icon: 'CODE',
      color: '#6366f1',
      bg: '#eef2ff'
    },
    {
      title: 'Project Experience',
      description: 'Real world projects with code on GitHub',
      tip: 'Build 2 to 3 projects and push them to GitHub',
      icon: 'PROJ',
      color: '#0ea5e9',
      bg: '#e0f2fe'
    },
    {
      title: 'Open Source',
      description: 'Contributions to public repositories',
      tip: 'Contribute to open source projects on GitHub',
      icon: 'OS',
      color: '#22c55e',
      bg: '#dcfce7'
    },
    {
      title: 'Certifications',
      description: 'Online courses and certifications',
      tip: 'Complete courses on Coursera, Udemy or NPTEL',
      icon: 'CERT',
      color: '#f59e0b',
      bg: '#fef9c3'
    },
    {
      title: 'Communication',
      description: 'Resume clarity and presentation',
      tip: 'Use action verbs and quantify your achievements',
      icon: 'COMM',
      color: '#ec4899',
      bg: '#fce7f3'
    },
    {
      title: 'Work Experience',
      description: 'Internships and part time work',
      tip: 'Apply for internships early, even short ones count',
      icon: 'WORK',
      color: '#14b8a6',
      bg: '#ccfbf1'
    }
  ]

  return (
    <div style={{ padding: '32px', background: '#F0F4FF', minHeight: '100vh' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '4px' }}>
        <h1 style={{ fontSize: '28px', fontWeight: '700', color: '#0A1F44', margin: 0 }}>Internship Readiness Score</h1>
        <button
          onClick={loadScores}
          style={{
            padding: '10px 20px',
            background: '#0A1F44',
            color: 'white',
            border: 'none',
            borderRadius: '10px',
            fontSize: '14px',
            fontWeight: '600',
            cursor: 'pointer'
          }}
        >
          Refresh Score
        </button>
      </div>
      <p style={{ color: '#64748b', marginBottom: '32px' }}>Your overall score based on resume quality and GitHub activity</p>

      <div style={{ background: 'white', borderRadius: '16px', padding: '40px', boxShadow: '0 2px 12px rgba(0,0,0,0.06)', marginBottom: '24px', textAlign: 'center' }}>
        <p style={{ color: '#64748b', fontSize: '16px', marginBottom: '8px' }}>Overall Internship Readiness</p>
        <div style={{ fontSize: '96px', fontWeight: '800', color: getScoreColor(overallScore), lineHeight: 1 }}>
          {overallScore}
        </div>
        <div style={{ fontSize: '20px', color: '#94a3b8', marginBottom: '16px' }}>out of 100</div>
        <div style={{
          display: 'inline-block',
          background: getScoreBg(overallScore),
          color: getScoreColor(overallScore),
          borderRadius: '24px',
          padding: '8px 24px',
          fontSize: '16px',
          fontWeight: '700',
          marginBottom: '24px'
        }}>
          {getScoreLabel(overallScore)}
        </div>

        <div style={{ background: '#f1f5f9', borderRadius: '12px', height: '16px', overflow: 'hidden', maxWidth: '600px', margin: '0 auto 24px' }}>
          <div style={{
            height: '100%',
            width: overallScore + '%',
            background: 'linear-gradient(90deg, #6366f1, #38BDF8)',
            borderRadius: '12px',
            transition: 'width 1s ease'
          }} />
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', maxWidth: '500px', margin: '0 auto' }}>
          {breakdown.map((item, i) => (
            <div key={i} style={{ background: '#f8fafc', borderRadius: '12px', padding: '20px', textAlign: 'center' }}>
              <div style={{ fontSize: '36px', fontWeight: '700', color: item.color }}>{item.score}</div>
              <div style={{ fontSize: '13px', fontWeight: '600', color: '#0A1F44', marginBottom: '4px' }}>{item.label}</div>
              <div style={{ fontSize: '12px', color: '#94a3b8' }}>Weight: {item.weight}</div>
            </div>
          ))}
        </div>
      </div>

      {overallScore === 0 && (
        <div style={{ background: '#fffbeb', border: '1px solid #fde68a', borderRadius: '12px', padding: '16px 20px', marginBottom: '24px', color: '#92400e', fontSize: '14px' }}>
          Score is 0 because no analysis has been done yet. Go to Resume Analyzer and GitHub Analyzer first, then come back and click Refresh Score.
        </div>
      )}

      <h2 style={{ fontSize: '20px', fontWeight: '700', color: '#0A1F44', marginBottom: '16px' }}>What Recruiters Look For</h2>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '16px' }}>
        {categories.map((cat, i) => (
          <div key={i} style={{ background: 'white', borderRadius: '12px', padding: '20px', boxShadow: '0 2px 8px rgba(0,0,0,0.05)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '12px' }}>
              <div style={{ background: cat.bg, color: cat.color, borderRadius: '8px', padding: '8px 10px', fontSize: '11px', fontWeight: '700' }}>
                {cat.icon}
              </div>
              <div style={{ fontWeight: '600', color: '#0A1F44', fontSize: '14px' }}>{cat.title}</div>
            </div>
            <p style={{ color: '#64748b', fontSize: '13px', marginBottom: '10px' }}>{cat.description}</p>
            <div style={{ background: cat.bg, borderRadius: '8px', padding: '8px 12px', fontSize: '12px', color: cat.color, fontWeight: '500' }}>
              Tip: {cat.tip}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}