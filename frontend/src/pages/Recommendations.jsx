import { useState } from 'react'

export default function Recommendations() {
  const resumeScore = parseInt(localStorage.getItem('resumeScore') || '0')
  const githubScore = parseInt(localStorage.getItem('githubScore') || '0')
  const overallScore = Math.round((resumeScore * 0.6) + (githubScore * 0.4))

  const resumeResult = localStorage.getItem('resumeResult')
    ? JSON.parse(localStorage.getItem('resumeResult'))
    : null

  const githubResult = localStorage.getItem('githubResult')
    ? JSON.parse(localStorage.getItem('githubResult'))
    : null

  const detectedSkills = resumeResult?.detectedSkills || []
  const topLanguages = githubResult?.stats?.topLanguages?.map(l => l.language) || []
  const allSkills = [...new Set([...detectedSkills, ...topLanguages])]

  const [filter, setFilter] = useState('all')
  const [savedJobs, setSavedJobs] = useState([])

  const allInternships = [
    {
      id: 1,
      title: 'Frontend Developer Intern',
      company: 'TCS Digital',
      location: 'Chennai, India',
      type: 'On-site',
      duration: '3 months',
      stipend: '₹15,000/month',
      requiredSkills: ['React', 'JavaScript', 'HTML', 'CSS'],
      category: 'frontend',
      match: 0,
      color: '#6366f1',
      bg: '#eef2ff',
      logo: 'TC'
    },
    {
      id: 2,
      title: 'Backend Developer Intern',
      company: 'Infosys',
      location: 'Bangalore, India',
      type: 'Hybrid',
      duration: '6 months',
      stipend: '₹20,000/month',
      requiredSkills: ['Node.js', 'Express', 'MongoDB', 'REST API'],
      category: 'backend',
      match: 0,
      color: '#0ea5e9',
      bg: '#e0f2fe',
      logo: 'IN'
    },
    {
      id: 3,
      title: 'Full Stack Intern',
      company: 'Zoho Corp',
      location: 'Chennai, India',
      type: 'On-site',
      duration: '6 months',
      stipend: '₹25,000/month',
      requiredSkills: ['React', 'Node.js', 'MongoDB', 'JavaScript'],
      category: 'fullstack',
      match: 0,
      color: '#10B981',
      bg: '#d1fae5',
      logo: 'ZO'
    },
    {
      id: 4,
      title: 'Data Science Intern',
      company: 'Wipro',
      location: 'Hyderabad, India',
      type: 'Remote',
      duration: '3 months',
      stipend: '₹18,000/month',
      requiredSkills: ['Python', 'Machine Learning', 'Pandas', 'NumPy'],
      category: 'data',
      match: 0,
      color: '#f59e0b',
      bg: '#fef9c3',
      logo: 'WI'
    },
    {
      id: 5,
      title: 'Machine Learning Intern',
      company: 'Samsung R&D',
      location: 'Bangalore, India',
      type: 'On-site',
      duration: '6 months',
      stipend: '₹30,000/month',
      requiredSkills: ['Python', 'TensorFlow', 'Deep Learning', 'NumPy'],
      category: 'data',
      match: 0,
      color: '#ec4899',
      bg: '#fce7f3',
      logo: 'SA'
    },
    {
      id: 6,
      title: 'Android Developer Intern',
      company: 'Freshworks',
      location: 'Chennai, India',
      type: 'On-site',
      duration: '4 months',
      stipend: '₹20,000/month',
      requiredSkills: ['Java', 'Kotlin', 'Android SDK', 'XML'],
      category: 'mobile',
      match: 0,
      color: '#14b8a6',
      bg: '#ccfbf1',
      logo: 'FR'
    },
    {
      id: 7,
      title: 'DevOps Intern',
      company: 'HCL Technologies',
      location: 'Noida, India',
      type: 'Hybrid',
      duration: '6 months',
      stipend: '₹22,000/month',
      requiredSkills: ['Linux', 'Docker', 'Git', 'CI/CD'],
      category: 'devops',
      match: 0,
      color: '#8b5cf6',
      bg: '#ede9fe',
      logo: 'HC'
    },
    {
      id: 8,
      title: 'UI/UX Design Intern',
      company: 'Razorpay',
      location: 'Bangalore, India',
      type: 'Remote',
      duration: '3 months',
      stipend: '₹15,000/month',
      requiredSkills: ['Figma', 'HTML', 'CSS', 'Design Thinking'],
      category: 'design',
      match: 0,
      color: '#f97316',
      bg: '#ffedd5',
      logo: 'RA'
    },
    {
      id: 9,
      title: 'Python Developer Intern',
      company: 'Cognizant',
      location: 'Pune, India',
      type: 'Remote',
      duration: '3 months',
      stipend: '₹16,000/month',
      requiredSkills: ['Python', 'Django', 'REST API', 'SQL'],
      category: 'backend',
      match: 0,
      color: '#0ea5e9',
      bg: '#e0f2fe',
      logo: 'CO'
    },
    {
      id: 10,
      title: 'Cloud Computing Intern',
      company: 'Accenture',
      location: 'Mumbai, India',
      type: 'Hybrid',
      duration: '6 months',
      stipend: '₹28,000/month',
      requiredSkills: ['AWS', 'Azure', 'Linux', 'Docker'],
      category: 'devops',
      match: 0,
      color: '#8b5cf6',
      bg: '#ede9fe',
      logo: 'AC'
    },
    {
      id: 11,
      title: 'React Native Intern',
      company: 'Swiggy',
      location: 'Bangalore, India',
      type: 'On-site',
      duration: '4 months',
      stipend: '₹25,000/month',
      requiredSkills: ['React Native', 'JavaScript', 'Redux', 'REST API'],
      category: 'mobile',
      match: 0,
      color: '#14b8a6',
      bg: '#ccfbf1',
      logo: 'SW'
    },
    {
      id: 12,
      title: 'Cybersecurity Intern',
      company: 'Tech Mahindra',
      location: 'Hyderabad, India',
      type: 'On-site',
      duration: '6 months',
      stipend: '₹20,000/month',
      requiredSkills: ['Linux', 'Networking', 'Python', 'Security'],
      category: 'security',
      match: 0,
      color: '#ef4444',
      bg: '#fee2e2',
      logo: 'TM'
    },
  ]

  const calculateMatch = (internship) => {
    if (allSkills.length === 0) return Math.floor(30 + Math.random() * 40)
    const matched = internship.requiredSkills.filter(skill =>
      allSkills.some(s => s.toLowerCase().includes(skill.toLowerCase()) || skill.toLowerCase().includes(s.toLowerCase()))
    )
    const skillMatch = Math.round((matched.length / internship.requiredSkills.length) * 100)
    const scoreBonus = Math.round(overallScore * 0.2)
    return Math.min(skillMatch + scoreBonus, 100)
  }

  const internshipsWithMatch = allInternships
    .map(job => ({ ...job, match: calculateMatch(job) }))
    .sort((a, b) => b.match - a.match)

  const categories = ['all', 'frontend', 'backend', 'fullstack', 'data', 'mobile', 'devops', 'design', 'security']

  const filtered = filter === 'all'
    ? internshipsWithMatch
    : internshipsWithMatch.filter(j => j.category === filter)

  const toggleSave = (id) => {
    setSavedJobs(prev =>
      prev.includes(id) ? prev.filter(j => j !== id) : [...prev, id]
    )
  }

  const getMatchColor = (match) => {
    if (match >= 70) return '#22c55e'
    if (match >= 40) return '#f59e0b'
    return '#ef4444'
  }

  const getMatchLabel = (match) => {
    if (match >= 70) return 'Strong Match'
    if (match >= 40) return 'Partial Match'
    return 'Low Match'
  }

  const topMatches = internshipsWithMatch.filter(j => j.match >= 70).length
  const partialMatches = internshipsWithMatch.filter(j => j.match >= 40 && j.match < 70).length

  return (
    <div style={{ padding: '32px', background: '#F0F4FF', minHeight: '100vh', fontFamily: 'Segoe UI, sans-serif' }}>

      <h1 style={{ fontSize: '28px', fontWeight: '700', color: '#0A1F44', marginBottom: '4px' }}>
        Internship Recommendations
      </h1>
      <p style={{ color: '#64748b', marginBottom: '24px' }}>
        Personalized matches based on your resume skills and GitHub profile
      </p>

      {/* Summary cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '16px', marginBottom: '24px' }}>
        {[
          { label: 'Total Listings', value: allInternships.length, color: '#6366f1', bg: '#eef2ff' },
          { label: 'Strong Matches', value: topMatches, color: '#22c55e', bg: '#dcfce7' },
          { label: 'Partial Matches', value: partialMatches, color: '#f59e0b', bg: '#fef9c3' },
        ].map((s, i) => (
          <div key={i} style={{ background: 'white', borderRadius: '12px', padding: '20px', boxShadow: '0 2px 8px rgba(0,0,0,0.05)', textAlign: 'center' }}>
            <div style={{ fontSize: '36px', fontWeight: '800', color: s.color }}>{s.value}</div>
            <div style={{ fontSize: '13px', color: '#64748b', marginTop: '4px' }}>{s.label}</div>
          </div>
        ))}
      </div>

      {/* Your skills */}
      {allSkills.length > 0 && (
        <div style={{ background: 'white', borderRadius: '12px', padding: '16px 20px', boxShadow: '0 2px 8px rgba(0,0,0,0.05)', marginBottom: '20px' }}>
          <p style={{ fontSize: '13px', fontWeight: '700', color: '#0A1F44', margin: '0 0 10px' }}>
            Matching based on your skills:
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
            {allSkills.slice(0, 12).map((skill, i) => (
              <span key={i} style={{ background: '#eef2ff', color: '#3C3489', fontSize: '12px', padding: '3px 10px', borderRadius: '99px', fontWeight: '500' }}>
                {skill}
              </span>
            ))}
            {allSkills.length > 12 && (
              <span style={{ background: '#f1f5f9', color: '#64748b', fontSize: '12px', padding: '3px 10px', borderRadius: '99px' }}>
                +{allSkills.length - 12} more
              </span>
            )}
          </div>
        </div>
      )}

      {/* No analysis warning */}
      {allSkills.length === 0 && (
        <div style={{ background: '#fffbeb', border: '1px solid #fde68a', borderRadius: '12px', padding: '14px 18px', marginBottom: '20px', color: '#92400e', fontSize: '14px' }}>
          Analyze your resume and GitHub first for accurate match scores. Showing estimated matches for now.
        </div>
      )}

      {/* Category filter */}
      <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '20px' }}>
        {categories.map(cat => (
          <button
            key={cat}
            onClick={() => setFilter(cat)}
            style={{
              padding: '7px 16px',
              borderRadius: '99px',
              border: 'none',
              cursor: 'pointer',
              fontSize: '12px',
              fontWeight: '600',
              background: filter === cat ? '#0A1F44' : 'white',
              color: filter === cat ? 'white' : '#64748b',
              boxShadow: '0 1px 4px rgba(0,0,0,0.06)',
              textTransform: 'capitalize'
            }}
          >
            {cat === 'all' ? 'All Roles' : cat}
          </button>
        ))}
      </div>

      {/* Job cards grid */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
        {filtered.map((job) => (
          <div key={job.id} style={{
            background: 'white',
            borderRadius: '14px',
            padding: '20px',
            boxShadow: '0 2px 8px rgba(0,0,0,0.05)',
            borderLeft: '4px solid ' + job.color,
            position: 'relative'
          }}>

            {/* Header */}
            <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: '12px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <div style={{
                  width: '44px', height: '44px', borderRadius: '10px',
                  background: job.bg, display: 'flex', alignItems: 'center',
                  justifyContent: 'center', fontSize: '13px', fontWeight: '700',
                  color: job.color, flexShrink: 0
                }}>
                  {job.logo}
                </div>
                <div>
                  <p style={{ fontSize: '14px', fontWeight: '700', color: '#0A1F44', margin: 0 }}>{job.title}</p>
                  <p style={{ fontSize: '12px', color: '#64748b', margin: 0 }}>{job.company}</p>
                </div>
              </div>

              {/* Save button */}
              <button
                onClick={() => toggleSave(job.id)}
                style={{
                  background: savedJobs.includes(job.id) ? '#fef9c3' : '#f8fafc',
                  border: 'none', borderRadius: '8px',
                  padding: '6px 10px', cursor: 'pointer',
                  fontSize: '16px'
                }}
              >
                {savedJobs.includes(job.id) ? '★' : '☆'}
              </button>
            </div>

            {/* Match score bar */}
            <div style={{ marginBottom: '12px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                <span style={{ fontSize: '11px', color: '#94a3b8' }}>Match score</span>
                <span style={{ fontSize: '12px', fontWeight: '700', color: getMatchColor(job.match) }}>
                  {job.match}% — {getMatchLabel(job.match)}
                </span>
              </div>
              <div style={{ height: '6px', background: '#f1f5f9', borderRadius: '99px' }}>
                <div style={{
                  height: '6px',
                  width: job.match + '%',
                  background: getMatchColor(job.match),
                  borderRadius: '99px',
                  transition: 'width 0.8s ease'
                }} />
              </div>
            </div>

            {/* Details row */}
            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '12px' }}>
              {[
                { icon: '📍', text: job.location },
                { icon: '🏢', text: job.type },
                { icon: '⏱', text: job.duration },
                { icon: '💰', text: job.stipend },
              ].map((d, i) => (
                <span key={i} style={{ fontSize: '11px', color: '#475569', display: 'flex', alignItems: 'center', gap: '3px' }}>
                  <span style={{ fontSize: '11px' }}>{d.icon}</span> {d.text}
                </span>
              ))}
            </div>

            {/* Required skills */}
            <div style={{ marginBottom: '14px' }}>
              <p style={{ fontSize: '11px', color: '#94a3b8', margin: '0 0 6px' }}>Required skills</p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4px' }}>
                {job.requiredSkills.map((skill, i) => {
                  const isMatched = allSkills.some(s =>
                    s.toLowerCase().includes(skill.toLowerCase()) ||
                    skill.toLowerCase().includes(s.toLowerCase())
                  )
                  return (
                    <span key={i} style={{
                      fontSize: '11px',
                      padding: '3px 8px',
                      borderRadius: '99px',
                      fontWeight: '500',
                      background: isMatched ? '#dcfce7' : '#fee2e2',
                      color: isMatched ? '#166534' : '#dc2626'
                    }}>
                      {isMatched ? '✓ ' : '✗ '}{skill}
                    </span>
                  )
                })}
              </div>
            </div>

            {/* Apply button */}
            <button
              style={{
                width: '100%',
                padding: '10px',
                background: job.match >= 70 ? job.color : '#f8fafc',
                color: job.match >= 70 ? 'white' : '#64748b',
                border: job.match >= 70 ? 'none' : '1px solid #e2e8f0',
                borderRadius: '8px',
                fontSize: '13px',
                fontWeight: '600',
                cursor: 'pointer'
              }}
            >
              {job.match >= 70 ? 'Apply Now' : 'View Details'}
            </button>
          </div>
        ))}
      </div>

      {filtered.length === 0 && (
        <div style={{ textAlign: 'center', padding: '48px', background: 'white', borderRadius: '12px' }}>
          <p style={{ color: '#94a3b8', fontSize: '15px' }}>No internships found for this category.</p>
        </div>
      )}

    </div>
  )
}