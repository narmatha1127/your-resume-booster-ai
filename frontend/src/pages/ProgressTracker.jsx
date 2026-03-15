import { useState, useEffect } from 'react'

const STORAGE_KEY = 'progressData'

const defaultGoals = [
  { id: 1, title: 'Upload and analyze resume', category: 'resume', done: false, points: 10 },
  { id: 2, title: 'Achieve resume score above 70', category: 'resume', done: false, points: 20 },
  { id: 3, title: 'Analyze GitHub profile', category: 'github', done: false, points: 10 },
  { id: 4, title: 'Have at least 5 public repositories', category: 'github', done: false, points: 15 },
  { id: 5, title: 'Add skills to your profile', category: 'profile', done: false, points: 10 },
  { id: 6, title: 'Fill in all profile fields', category: 'profile', done: false, points: 10 },
  { id: 7, title: 'Achieve overall readiness above 50', category: 'score', done: false, points: 20 },
  { id: 8, title: 'Achieve overall readiness above 75', category: 'score', done: false, points: 30 },
  { id: 9, title: 'View internship recommendations', category: 'explore', done: false, points: 5 },
  { id: 10, title: 'Save at least one internship', category: 'explore', done: false, points: 10 },
  { id: 11, title: 'Add LinkedIn URL to profile', category: 'profile', done: false, points: 5 },
  { id: 12, title: 'Get a GitHub score above 50', category: 'github', done: false, points: 15 },
]

const milestones = [
  { points: 20, label: 'Beginner', icon: '🌱', color: '#94a3b8', bg: '#f1f5f9' },
  { points: 50, label: 'Explorer', icon: '🔍', color: '#0ea5e9', bg: '#e0f2fe' },
  { points: 80, label: 'Builder', icon: '🔨', color: '#6366f1', bg: '#eef2ff' },
  { points: 110, label: 'Achiever', icon: '🏆', color: '#f59e0b', bg: '#fef9c3' },
  { points: 140, label: 'Champion', icon: '🚀', color: '#22c55e', bg: '#dcfce7' },
]

export default function ProgressTracker() {
  const resumeScore = parseInt(localStorage.getItem('resumeScore') || '0')
  const githubScore = parseInt(localStorage.getItem('githubScore') || '0')
  const overallScore = Math.round((resumeScore * 0.6) + (githubScore * 0.4))

  const resumeResult = localStorage.getItem('resumeResult')
    ? JSON.parse(localStorage.getItem('resumeResult'))
    : null

  const githubResult = localStorage.getItem('githubResult')
    ? JSON.parse(localStorage.getItem('githubResult'))
    : null

  const [goals, setGoals] = useState(() => {
    const saved = localStorage.getItem(STORAGE_KEY)
    return saved ? JSON.parse(saved) : defaultGoals
  })

  const [newGoalText, setNewGoalText] = useState('')
  const [activeTab, setActiveTab] = useState('all')
  const [showAddForm, setShowAddForm] = useState(false)

  useEffect(() => {
    const updated = goals.map(goal => {
      let done = goal.done
      if (goal.id === 1) done = resumeScore > 0
      if (goal.id === 2) done = resumeScore >= 70
      if (goal.id === 3) done = githubScore > 0
      if (goal.id === 4) done = (githubResult?.stats?.totalRepos || 0) >= 5
      if (goal.id === 7) done = overallScore >= 50
      if (goal.id === 8) done = overallScore >= 75
      if (goal.id === 12) done = githubScore >= 50
      return { ...goal, done }
    })
    setGoals(updated)
  }, [resumeScore, githubScore, overallScore])

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(goals))
  }, [goals])

  const toggleGoal = (id) => {
    const autoIds = [1, 2, 3, 4, 7, 8, 12]
    if (autoIds.includes(id)) return
    setGoals(prev => prev.map(g => g.id === id ? { ...g, done: !g.done } : g))
  }

  const addGoal = () => {
    if (!newGoalText.trim()) return
    const newGoal = {
      id: Date.now(),
      title: newGoalText.trim(),
      category: 'custom',
      done: false,
      points: 10
    }
    setGoals(prev => [...prev, newGoal])
    setNewGoalText('')
    setShowAddForm(false)
  }

  const deleteGoal = (id) => {
    const autoIds = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]
    if (autoIds.includes(id)) return
    setGoals(prev => prev.filter(g => g.id !== id))
  }

  const totalPoints = goals.filter(g => g.done).reduce((sum, g) => sum + g.points, 0)
  const maxPoints = goals.reduce((sum, g) => sum + g.points, 0)
  const completedCount = goals.filter(g => g.done).length
  const totalCount = goals.length
  const completionPercent = Math.round((completedCount / totalCount) * 100)

  const currentMilestone = milestones.reduce((best, m) => {
    return totalPoints >= m.points ? m : best
  }, milestones[0])

  const nextMilestone = milestones.find(m => totalPoints < m.points) || milestones[milestones.length - 1]

  const categories = ['all', 'resume', 'github', 'profile', 'score', 'explore', 'custom']

  const filteredGoals = activeTab === 'all'
    ? goals
    : goals.filter(g => g.category === activeTab)

  const categoryColors = {
    resume: '#6366f1',
    github: '#10B981',
    profile: '#0ea5e9',
    score: '#f59e0b',
    explore: '#ec4899',
    custom: '#14b8a6'
  }

  const autoIds = [1, 2, 3, 4, 7, 8, 12]

  return (
    <div style={{ padding: '32px', background: '#F0F4FF', minHeight: '100vh', fontFamily: 'Segoe UI, sans-serif' }}>

      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '4px' }}>
        <h1 style={{ fontSize: '28px', fontWeight: '700', color: '#0A1F44', margin: 0 }}>Progress Tracker</h1>
        <button
          onClick={() => setShowAddForm(!showAddForm)}
          style={{
            padding: '10px 20px',
            background: '#0A1F44',
            color: 'white',
            border: 'none',
            borderRadius: '10px',
            fontSize: '13px',
            fontWeight: '600',
            cursor: 'pointer'
          }}
        >
          + Add Custom Goal
        </button>
      </div>
      <p style={{ color: '#64748b', marginBottom: '24px' }}>Track your journey to internship readiness</p>

      {/* Add goal form */}
      {showAddForm && (
        <div style={{ background: 'white', borderRadius: '12px', padding: '20px', boxShadow: '0 2px 8px rgba(0,0,0,0.05)', marginBottom: '20px' }}>
          <p style={{ fontSize: '14px', fontWeight: '700', color: '#0A1F44', margin: '0 0 12px' }}>Add a custom goal</p>
          <div style={{ display: 'flex', gap: '10px' }}>
            <input
              value={newGoalText}
              onChange={e => setNewGoalText(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && addGoal()}
              placeholder="e.g. Complete a React project"
              style={{
                flex: 1, padding: '10px 14px',
                border: '1px solid #e2e8f0', borderRadius: '8px',
                fontSize: '14px', color: '#0A1F44', outline: 'none'
              }}
            />
            <button
              onClick={addGoal}
              style={{ padding: '10px 20px', background: '#6366f1', color: 'white', border: 'none', borderRadius: '8px', fontSize: '13px', fontWeight: '600', cursor: 'pointer' }}
            >
              Add
            </button>
            <button
              onClick={() => setShowAddForm(false)}
              style={{ padding: '10px 20px', background: 'transparent', color: '#64748b', border: '1px solid #e2e8f0', borderRadius: '8px', fontSize: '13px', cursor: 'pointer' }}
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      {/* Top stats */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '16px', marginBottom: '24px' }}>
        {[
          { label: 'Goals Completed', value: completedCount + '/' + totalCount, color: '#6366f1' },
          { label: 'Points Earned', value: totalPoints, color: '#10B981' },
          { label: 'Completion', value: completionPercent + '%', color: '#f59e0b' },
          { label: 'Current Rank', value: currentMilestone.label, color: currentMilestone.color },
        ].map((s, i) => (
          <div key={i} style={{ background: 'white', borderRadius: '12px', padding: '20px', boxShadow: '0 2px 8px rgba(0,0,0,0.05)', textAlign: 'center' }}>
            <div style={{ fontSize: i === 3 ? '20px' : '28px', fontWeight: '800', color: s.color }}>{s.value}</div>
            <div style={{ fontSize: '12px', color: '#94a3b8', marginTop: '4px' }}>{s.label}</div>
          </div>
        ))}
      </div>

      {/* Overall progress bar */}
      <div style={{ background: 'white', borderRadius: '12px', padding: '24px', boxShadow: '0 2px 8px rgba(0,0,0,0.05)', marginBottom: '20px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
          <p style={{ fontSize: '14px', fontWeight: '700', color: '#0A1F44', margin: 0 }}>Overall Progress</p>
          <span style={{ fontSize: '13px', color: '#64748b' }}>{totalPoints} / {maxPoints} points</span>
        </div>
        <div style={{ height: '12px', background: '#f1f5f9', borderRadius: '99px', overflow: 'hidden', marginBottom: '16px' }}>
          <div style={{
            height: '100%',
            width: Math.round((totalPoints / maxPoints) * 100) + '%',
            background: 'linear-gradient(90deg, #6366f1, #38BDF8)',
            borderRadius: '99px',
            transition: 'width 0.8s ease'
          }} />
        </div>

        {/* Milestones row */}
        <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
          {milestones.map((m, i) => {
            const reached = totalPoints >= m.points
            return (
              <div key={i} style={{
                display: 'flex', alignItems: 'center', gap: '6px',
                background: reached ? m.bg : '#f8fafc',
                border: '1px solid ' + (reached ? m.color + '40' : '#e2e8f0'),
                borderRadius: '99px', padding: '5px 12px',
                opacity: reached ? 1 : 0.5
              }}>
                <span style={{ fontSize: '14px' }}>{m.icon}</span>
                <span style={{ fontSize: '12px', fontWeight: '600', color: reached ? m.color : '#94a3b8' }}>
                  {m.label}
                </span>
                <span style={{ fontSize: '11px', color: '#94a3b8' }}>{m.points}pts</span>
              </div>
            )
          })}
        </div>

        {totalPoints < nextMilestone.points && (
          <p style={{ fontSize: '12px', color: '#64748b', marginTop: '12px', marginBottom: 0 }}>
            You need <span style={{ fontWeight: '700', color: nextMilestone.color }}>{nextMilestone.points - totalPoints} more points</span> to reach <span style={{ fontWeight: '700' }}>{nextMilestone.label}</span>
          </p>
        )}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>

        {/* Left — goals list */}
        <div>
          <div style={{ background: 'white', borderRadius: '12px', padding: '24px', boxShadow: '0 2px 8px rgba(0,0,0,0.05)' }}>

            {/* Category tabs */}
            <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', marginBottom: '16px' }}>
              {categories.map(cat => (
                <button
                  key={cat}
                  onClick={() => setActiveTab(cat)}
                  style={{
                    padding: '5px 12px', borderRadius: '99px', border: 'none',
                    cursor: 'pointer', fontSize: '11px', fontWeight: '600',
                    background: activeTab === cat ? '#0A1F44' : '#f1f5f9',
                    color: activeTab === cat ? 'white' : '#64748b',
                    textTransform: 'capitalize'
                  }}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {filteredGoals.map(goal => {
                const isAuto = autoIds.includes(goal.id)
                const catColor = categoryColors[goal.category] || '#6366f1'
                return (
                  <div
                    key={goal.id}
                    onClick={() => toggleGoal(goal.id)}
                    style={{
                      display: 'flex', alignItems: 'center', gap: '12px',
                      padding: '12px 14px',
                      background: goal.done ? '#f0fdf4' : '#f8fafc',
                      borderRadius: '10px',
                      border: '1px solid ' + (goal.done ? '#bbf7d0' : '#e2e8f0'),
                      cursor: isAuto ? 'default' : 'pointer',
                      transition: 'all 0.2s'
                    }}
                  >
                    {/* Checkbox */}
                    <div style={{
                      width: '20px', height: '20px', borderRadius: '50%', flexShrink: 0,
                      background: goal.done ? '#22c55e' : 'white',
                      border: '2px solid ' + (goal.done ? '#22c55e' : '#d1d5db'),
                      display: 'flex', alignItems: 'center', justifyContent: 'center'
                    }}>
                      {goal.done && <span style={{ color: 'white', fontSize: '11px', fontWeight: '700' }}>✓</span>}
                    </div>

                    <div style={{ flex: 1 }}>
                      <p style={{
                        fontSize: '13px', fontWeight: '600', margin: 0,
                        color: goal.done ? '#166534' : '#0A1F44',
                        textDecoration: goal.done ? 'line-through' : 'none'
                      }}>
                        {goal.title}
                      </p>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginTop: '2px' }}>
                        <span style={{
                          fontSize: '10px', padding: '1px 7px', borderRadius: '99px',
                          background: catColor + '20', color: catColor,
                          fontWeight: '600', textTransform: 'capitalize'
                        }}>
                          {goal.category}
                        </span>
                        {isAuto && (
                          <span style={{ fontSize: '10px', color: '#94a3b8' }}>auto-tracked</span>
                        )}
                      </div>
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <span style={{
                        fontSize: '11px', fontWeight: '700',
                        color: goal.done ? '#22c55e' : '#94a3b8'
                      }}>
                        +{goal.points}pts
                      </span>
                      {!autoIds.includes(goal.id) && (
                        <button
                          onClick={e => { e.stopPropagation(); deleteGoal(goal.id) }}
                          style={{
                            background: 'transparent', border: 'none',
                            color: '#94a3b8', cursor: 'pointer',
                            fontSize: '14px', padding: '0 2px',
                            display: goal.category === 'custom' ? 'block' : 'none'
                          }}
                        >
                          ×
                        </button>
                      )}
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </div>

        {/* Right — summary + tips */}
        <div>

          {/* Category breakdown */}
          <div style={{ background: 'white', borderRadius: '12px', padding: '24px', boxShadow: '0 2px 8px rgba(0,0,0,0.05)', marginBottom: '16px' }}>
            <p style={{ fontSize: '14px', fontWeight: '700', color: '#0A1F44', margin: '0 0 16px' }}>Category Breakdown</p>
            {Object.entries(categoryColors).map(([cat, color]) => {
              const catGoals = goals.filter(g => g.category === cat)
              if (catGoals.length === 0) return null
              const catDone = catGoals.filter(g => g.done).length
              const catPercent = Math.round((catDone / catGoals.length) * 100)
              return (
                <div key={cat} style={{ marginBottom: '12px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                    <span style={{ fontSize: '12px', fontWeight: '600', color: '#0A1F44', textTransform: 'capitalize' }}>{cat}</span>
                    <span style={{ fontSize: '12px', color: '#64748b' }}>{catDone}/{catGoals.length}</span>
                  </div>
                  <div style={{ height: '6px', background: '#f1f5f9', borderRadius: '99px' }}>
                    <div style={{
                      height: '6px', width: catPercent + '%',
                      background: color, borderRadius: '99px',
                      transition: 'width 0.6s ease'
                    }} />
                  </div>
                </div>
              )
            })}
          </div>

          {/* Tips */}
          <div style={{ background: 'white', borderRadius: '12px', padding: '24px', boxShadow: '0 2px 8px rgba(0,0,0,0.05)' }}>
            <p style={{ fontSize: '14px', fontWeight: '700', color: '#0A1F44', margin: '0 0 16px' }}>Next Steps</p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {goals.filter(g => !g.done).slice(0, 5).map((goal, i) => (
                <div key={i} style={{ display: 'flex', gap: '10px', alignItems: 'flex-start' }}>
                  <div style={{
                    width: '24px', height: '24px', borderRadius: '50%',
                    background: '#eef2ff', display: 'flex', alignItems: 'center',
                    justifyContent: 'center', fontSize: '11px', fontWeight: '700',
                    color: '#6366f1', flexShrink: 0
                  }}>
                    {i + 1}
                  </div>
                  <div>
                    <p style={{ fontSize: '13px', color: '#0A1F44', margin: 0, fontWeight: '500' }}>{goal.title}</p>
                    <p style={{ fontSize: '11px', color: '#94a3b8', margin: 0 }}>+{goal.points} points</p>
                  </div>
                </div>
              ))}
              {goals.filter(g => !g.done).length === 0 && (
                <div style={{ textAlign: 'center', padding: '20px' }}>
                  <p style={{ fontSize: '24px', margin: '0 0 8px' }}>🎉</p>
                  <p style={{ fontSize: '14px', fontWeight: '700', color: '#22c55e', margin: 0 }}>All goals completed!</p>
                  <p style={{ fontSize: '12px', color: '#64748b', margin: '4px 0 0' }}>Add custom goals to keep growing</p>
                </div>
              )}
            </div>
          </div>

        </div>
      </div>
    </div>
  )
}