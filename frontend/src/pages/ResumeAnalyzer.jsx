import { useState, useEffect } from 'react'
import API from '../services/api'

export default function ResumeAnalyzer() {
  const [file, setFile] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [result, setResult] = useState(null)

  useEffect(() => {
    const saved = localStorage.getItem('resumeResult')
    if (saved) {
      setResult(JSON.parse(saved))
    }
  }, [])

  const handleFileChange = (e) => {
    const selected = e.target.files[0]
    if (selected && selected.type === 'application/pdf') {
      setFile(selected)
      setError('')
    } else {
      setError('Please select a PDF file only')
    }
  }

  const handleDrop = (e) => {
    e.preventDefault()
    const dropped = e.dataTransfer.files[0]
    if (dropped && dropped.type === 'application/pdf') {
      setFile(dropped)
      setError('')
    } else {
      setError('Please drop a PDF file only')
    }
  }

  const handleAnalyze = async () => {
    if (!file) { setError('Please select a PDF file first'); return }
    setLoading(true)
    setError('')
    setResult(null)
    try {
      const formData = new FormData()
      formData.append('resume', file)
      const response = await API.post('/resume/analyze', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      })
      if (response.data.success) {
        setResult(response.data.data)
        localStorage.setItem('resumeResult', JSON.stringify(response.data.data))
        localStorage.setItem('resumeScore', response.data.data.resumeScore)
      } else {
        setError(response.data.message || 'Analysis failed')
      }
    } catch (err) {
      setError(err.response?.data?.message || err.message || 'Analysis failed')
    } finally {
      setLoading(false)
    }
  }

  const getScoreColor = (score) => {
    if (score >= 75) return '#22c55e'
    if (score >= 50) return '#f59e0b'
    return '#ef4444'
  }

  return (
    <div style={{ padding: '32px', background: '#F0F4FF', minHeight: '100vh' }}>
      <h1 style={{ fontSize: '28px', fontWeight: '700', color: '#0A1F44', marginBottom: '4px' }}>Resume Analyzer</h1>
      <p style={{ color: '#64748b', marginBottom: '32px' }}>Upload your PDF resume to get an AI-powered score and improvement suggestions</p>

      <div style={{ background: 'white', borderRadius: '16px', padding: '32px', boxShadow: '0 2px 12px rgba(0,0,0,0.06)', marginBottom: '24px' }}>
        <div
          onDrop={handleDrop}
          onDragOver={(e) => e.preventDefault()}
          onClick={() => document.getElementById('resumeInput').click()}
          style={{
            border: file ? '2px dashed #22c55e' : '2px dashed #38BDF8',
            borderRadius: '12px',
            padding: '48px',
            textAlign: 'center',
            cursor: 'pointer',
            background: file ? '#f0fdf4' : '#f8fbff',
            marginBottom: '20px'
          }}
        >
          <input id="resumeInput" type="file" accept=".pdf" onChange={handleFileChange} style={{ display: 'none' }} />
          {file ? (
            <div>
              <div style={{ fontSize: '40px', marginBottom: '8px' }}>📄</div>
              <p style={{ fontWeight: '600', color: '#0A1F44' }}>{file.name}</p>
              <p style={{ color: '#22c55e', fontSize: '14px' }}>File selected successfully</p>
            </div>
          ) : (
            <div>
              <div style={{ fontSize: '40px', marginBottom: '8px' }}>📂</div>
              <p style={{ fontWeight: '600', color: '#0A1F44' }}>Drag and drop your resume here</p>
              <p style={{ color: '#64748b', fontSize: '14px' }}>or click to browse files</p>
              <p style={{ color: '#94a3b8', fontSize: '12px', marginTop: '8px' }}>PDF files only, max 5MB</p>
            </div>
          )}
        </div>

        {error && (
          <div style={{ background: '#fef2f2', border: '1px solid #fecaca', borderRadius: '8px', padding: '12px 16px', color: '#dc2626', marginBottom: '16px', fontSize: '14px' }}>
            {error}
          </div>
        )}

        <button
          onClick={handleAnalyze}
          disabled={loading || !file}
          style={{
            width: '100%',
            padding: '14px',
            background: loading || !file ? '#94a3b8' : '#0A1F44',
            color: 'white',
            border: 'none',
            borderRadius: '10px',
            fontSize: '16px',
            fontWeight: '600',
            cursor: loading || !file ? 'not-allowed' : 'pointer'
          }}
        >
          {loading ? 'Analyzing your resume...' : 'Analyze My Resume'}
        </button>
      </div>

      {result && (
        <div>
          <div style={{ background: 'white', borderRadius: '16px', padding: '32px', boxShadow: '0 2px 12px rgba(0,0,0,0.06)', marginBottom: '24px', textAlign: 'center' }}>
            <p style={{ color: '#64748b', marginBottom: '8px', fontSize: '16px' }}>Your Resume Score</p>
            <div style={{ fontSize: '80px', fontWeight: '800', color: getScoreColor(result.resumeScore) }}>
              {result.resumeScore}
            </div>
            <div style={{ fontSize: '18px', color: '#64748b' }}>out of 100</div>
            <div style={{ display: 'inline-block', background: '#f1f5f9', borderRadius: '20px', padding: '6px 16px', marginTop: '12px', fontSize: '14px', fontWeight: '600', color: '#0A1F44' }}>
              {result.experienceLevel} Level
            </div>
            <p style={{ color: '#475569', marginTop: '16px', lineHeight: '1.6' }}>{result.summary}</p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px', marginBottom: '24px' }}>
            <div style={{ background: 'white', borderRadius: '16px', padding: '24px', boxShadow: '0 2px 12px rgba(0,0,0,0.06)' }}>
              <h3 style={{ color: '#0A1F44', fontWeight: '700', marginBottom: '16px', fontSize: '16px' }}>Detected Skills</h3>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                {result.detectedSkills.length > 0 ? result.detectedSkills.map((skill, i) => (
                  <span key={i} style={{ background: '#dcfce7', color: '#16a34a', padding: '4px 12px', borderRadius: '20px', fontSize: '13px', fontWeight: '500' }}>
                    {skill}
                  </span>
                )) : <p style={{ color: '#94a3b8' }}>No skills detected</p>}
              </div>
            </div>

            <div style={{ background: 'white', borderRadius: '16px', padding: '24px', boxShadow: '0 2px 12px rgba(0,0,0,0.06)' }}>
              <h3 style={{ color: '#0A1F44', fontWeight: '700', marginBottom: '16px', fontSize: '16px' }}>Missing Skills</h3>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                {result.missingSkills.map((skill, i) => (
                  <span key={i} style={{ background: '#fee2e2', color: '#dc2626', padding: '4px 12px', borderRadius: '20px', fontSize: '13px', fontWeight: '500' }}>
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' }}>
            <div style={{ background: 'white', borderRadius: '16px', padding: '24px', boxShadow: '0 2px 12px rgba(0,0,0,0.06)' }}>
              <h3 style={{ color: '#0A1F44', fontWeight: '700', marginBottom: '16px', fontSize: '16px' }}>Strengths</h3>
              {result.strengths.map((s, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '8px', marginBottom: '10px' }}>
                  <span style={{ color: '#22c55e', fontSize: '16px', marginTop: '2px' }}>✓</span>
                  <span style={{ color: '#475569', fontSize: '14px' }}>{s}</span>
                </div>
              ))}
            </div>

            <div style={{ background: 'white', borderRadius: '16px', padding: '24px', boxShadow: '0 2px 12px rgba(0,0,0,0.06)' }}>
              <h3 style={{ color: '#0A1F44', fontWeight: '700', marginBottom: '16px', fontSize: '16px' }}>Suggestions</h3>
              {result.suggestions.map((s, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '8px', marginBottom: '10px' }}>
                  <span style={{ color: '#f59e0b', fontSize: '16px', marginTop: '2px' }}>→</span>
                  <span style={{ color: '#475569', fontSize: '14px' }}>{s}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}