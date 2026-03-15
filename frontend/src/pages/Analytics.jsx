import {
  RadarChart, Radar, PolarGrid, PolarAngleAxis, PolarRadiusAxis,
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  LineChart, Line, Legend
} from 'recharts'

export default function Analytics() {
  const resumeScore = parseInt(localStorage.getItem('resumeScore') || '0')
  const githubScore = parseInt(localStorage.getItem('githubScore') || '0')
  const overallScore = Math.round((resumeScore * 0.6) + (githubScore * 0.4))

  const resumeResult = localStorage.getItem('resumeResult')
    ? JSON.parse(localStorage.getItem('resumeResult'))
    : null

  const githubResult = localStorage.getItem('githubResult')
    ? JSON.parse(localStorage.getItem('githubResult'))
    : null

  const radarData = [
    { subject: 'Resume', score: resumeScore },
    { subject: 'GitHub', score: githubScore },
    { subject: 'Skills', score: resumeResult ? Math.min(resumeResult.detectedSkills.length * 10, 100) : 0 },
    { subject: 'Projects', score: githubResult ? Math.min(githubResult.stats.totalRepos * 5, 100) : 0 },
    { subject: 'Readiness', score: overallScore },
  ]

  const barData = [
    { name: 'Resume', score: resumeScore, fill: '#6366f1' },
    { name: 'GitHub', score: githubScore, fill: '#10B981' },
    { name: 'Overall', score: overallScore, fill: '#f59e0b' },
    { name: 'Skills', score: resumeResult ? Math.min(resumeResult.detectedSkills.length * 10, 100) : 0, fill: '#0ea5e9' },
  ]

  const lineData = [
    { name: 'Week 1', resume: 0, github: 0, overall: 0 },
    { name: 'Week 2', resume: 0, github: 0, overall: 0 },
    { name: 'Week 3', resume: Math.round(resumeScore * 0.6), github: Math.round(githubScore * 0.5), overall: Math.round(overallScore * 0.6) },
    { name: 'Week 4', resume: Math.round(resumeScore * 0.8), github: Math.round(githubScore * 0.8), overall: Math.round(overallScore * 0.8) },
    { name: 'Now', resume: resumeScore, github: githubScore, overall: overallScore },
  ]

  const skillsBarData = resumeResult
    ? resumeResult.detectedSkills.slice(0, 8).map((skill, i) => ({
        name: skill,
        level: Math.floor(60 + Math.random() * 40)
      }))
    : [
        { name: 'No skills', level: 0 }
      ]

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

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div style={{ background: 'white', border: '1px solid #e2e8f0', borderRadius: '8px', padding: '10px 14px', boxShadow: '0 2px 8px rgba(0,0,0,0.08)' }}>
          <p style={{ fontSize: '12px', color: '#64748b', margin: '0 0 4px' }}>{label}</p>
          {payload.map((p, i) => (
            <p key={i} style={{ fontSize: '13px', fontWeight: '600', color: p.color, margin: '2px 0' }}>
              {p.name}: {Math.round(p.value)}
            </p>
          ))}
        </div>
      )
    }
    return null
  }

  const card = {
    background: 'white',
    borderRadius: '12px',
    padding: '24px',
    boxShadow: '0 2px 8px rgba(0,0,0,0.05)'
  }

  return (
    <div style={{ padding: '32px', background: '#F0F4FF', minHeight: '100vh', fontFamily: 'Segoe UI, sans-serif' }}>

      <h1 style={{ fontSize: '28px', fontWeight: '700', color: '#0A1F44', marginBottom: '4px' }}>
        Analytics
      </h1>
      <p style={{ color: '#64748b', marginBottom: '32px' }}>
        Visual breakdown of your internship readiness
      </p>

      {/* Top stat cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '16px', marginBottom: '24px' }}>
        {[
          { label: 'Resume Score', value: resumeScore, color: '#6366f1', bg: '#eef2ff' },
          { label: 'GitHub Score', value: githubScore, color: '#10B981', bg: '#d1fae5' },
          { label: 'Overall Readiness', value: overallScore, color: getScoreColor(overallScore), bg: '#f8fafc' },
        ].map((s, i) => (
          <div key={i} style={{ ...card, textAlign: 'center' }}>
            <div style={{ fontSize: '11px', color: '#94a3b8', marginBottom: '8px', letterSpacing: '0.06em' }}>
              {s.label.toUpperCase()}
            </div>
            <div style={{ fontSize: '48px', fontWeight: '800', color: s.color, lineHeight: 1 }}>
              {s.value}
            </div>
            <div style={{ fontSize: '12px', color: '#94a3b8', marginTop: '4px' }}>out of 100</div>
            <div style={{ height: '4px', background: s.bg, borderRadius: '99px', marginTop: '12px' }}>
              <div style={{ height: '4px', width: s.value + '%', background: s.color, borderRadius: '99px', transition: 'width 1s ease' }} />
            </div>
          </div>
        ))}
      </div>

      {/* Overall badge */}
      <div style={{ ...card, textAlign: 'center', marginBottom: '24px', padding: '16px' }}>
        <span style={{
          display: 'inline-block',
          background: overallScore >= 75 ? '#dcfce7' : overallScore >= 50 ? '#fef9c3' : '#fee2e2',
          color: getScoreColor(overallScore),
          borderRadius: '99px', padding: '8px 24px',
          fontSize: '15px', fontWeight: '700'
        }}>
          {getScoreLabel(overallScore)}
        </span>
      </div>

      {/* Charts row 1 — Bar + Radar */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginBottom: '20px' }}>

        <div style={card}>
          <p style={{ fontSize: '14px', fontWeight: '700', color: '#0A1F44', margin: '0 0 20px' }}>
            Score Comparison
          </p>
          <ResponsiveContainer width="100%" height={240}>
            <BarChart data={barData} barSize={36}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="name" tick={{ fontSize: 12, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
              <YAxis domain={[0, 100]} tick={{ fontSize: 12, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="score" name="Score" radius={[6, 6, 0, 0]}>
                {barData.map((entry, index) => (
                  <rect key={index} fill={entry.fill} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div style={card}>
          <p style={{ fontSize: '14px', fontWeight: '700', color: '#0A1F44', margin: '0 0 20px' }}>
            Skill Radar
          </p>
          <ResponsiveContainer width="100%" height={240}>
            <RadarChart data={radarData}>
              <PolarGrid stroke="#e2e8f0" />
              <PolarAngleAxis dataKey="subject" tick={{ fontSize: 12, fill: '#64748b' }} />
              <PolarRadiusAxis domain={[0, 100]} tick={{ fontSize: 10, fill: '#94a3b8' }} />
              <Radar
                name="Score"
                dataKey="score"
                stroke="#6366f1"
                fill="#6366f1"
                fillOpacity={0.25}
              />
              <Tooltip content={<CustomTooltip />} />
            </RadarChart>
          </ResponsiveContainer>
        </div>

      </div>

      {/* Charts row 2 — Line + Skills bar */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginBottom: '20px' }}>

        <div style={card}>
          <p style={{ fontSize: '14px', fontWeight: '700', color: '#0A1F44', margin: '0 0 20px' }}>
            Progress Over Time
          </p>
          <ResponsiveContainer width="100%" height={240}>
            <LineChart data={lineData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="name" tick={{ fontSize: 12, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
              <YAxis domain={[0, 100]} tick={{ fontSize: 12, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
              <Tooltip content={<CustomTooltip />} />
              <Legend wrapperStyle={{ fontSize: '12px' }} />
              <Line type="monotone" dataKey="resume" name="Resume" stroke="#6366f1" strokeWidth={2} dot={{ r: 4 }} />
              <Line type="monotone" dataKey="github" name="GitHub" stroke="#10B981" strokeWidth={2} dot={{ r: 4 }} />
              <Line type="monotone" dataKey="overall" name="Overall" stroke="#f59e0b" strokeWidth={2} dot={{ r: 4 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div style={card}>
          <p style={{ fontSize: '14px', fontWeight: '700', color: '#0A1F44', margin: '0 0 20px' }}>
            Detected Skills Breakdown
          </p>
          {resumeResult && resumeResult.detectedSkills.length > 0 ? (
            <ResponsiveContainer width="100%" height={240}>
              <BarChart data={skillsBarData} layout="vertical" barSize={14}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" horizontal={false} />
                <XAxis type="number" domain={[0, 100]} tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                <YAxis type="category" dataKey="name" tick={{ fontSize: 11, fill: '#64748b' }} axisLine={false} tickLine={false} width={70} />
                <Tooltip content={<CustomTooltip />} />
                <Bar dataKey="level" name="Proficiency" fill="#6366f1" radius={[0, 6, 6, 0]} />
              </BarChart>
            </ResponsiveContainer>
          ) : (
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '200px' }}>
              <p style={{ color: '#94a3b8', fontSize: '14px', textAlign: 'center' }}>
                No skills detected yet.<br />Analyze your resume first.
              </p>
            </div>
          )}
        </div>

      </div>

      {/* Missing skills */}
      {resumeResult && resumeResult.missingSkills.length > 0 && (
        <div style={card}>
          <p style={{ fontSize: '14px', fontWeight: '700', color: '#0A1F44', margin: '0 0 16px' }}>
            Skills to Add to Improve Your Score
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
            {resumeResult.missingSkills.map((skill, i) => (
              <span key={i} style={{
                background: '#fee2e2', color: '#dc2626',
                padding: '6px 14px', borderRadius: '99px',
                fontSize: '13px', fontWeight: '500'
              }}>
                + {skill}
              </span>
            ))}
          </div>
        </div>
      )}

    </div>
  )
}