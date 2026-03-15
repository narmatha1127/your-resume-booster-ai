import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import { useAuth } from './context/AuthContext'
import LandingPage from './pages/LandingPage'
import Login from './pages/Login'
import Signup from './pages/Signup'
import Dashboard from './pages/Dashboard'
import ForgotPassword from './pages/ForgotPassword'
import Profile from './pages/Profile'

function PrivateRoute({ children }) {
  const { user, loading } = useAuth()
  if (loading) return (
    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh', background: '#F0F4FF' }}>
      <p style={{ color: '#64748b', fontSize: '16px' }}>Loading...</p>
    </div>
  )
  return user ? children : <Navigate to='/login' />
}

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path='/' element={<LandingPage />} />
        <Route path='/login' element={<Login />} />
        <Route path='/signup' element={<Signup />} />
        <Route path='/forgot-password' element={<ForgotPassword />} />
        <Route path='/dashboard' element={<PrivateRoute><Dashboard page='overview' /></PrivateRoute>} />
        <Route path='/dashboard/github' element={<PrivateRoute><Dashboard page='github' /></PrivateRoute>} />
        <Route path='/dashboard/resume' element={<PrivateRoute><Dashboard page='resume' /></PrivateRoute>} />
        <Route path='/dashboard/score' element={<PrivateRoute><Dashboard page='score' /></PrivateRoute>} />
        <Route path='/dashboard/profile' element={<PrivateRoute><Dashboard page='profile' /></PrivateRoute>} />
        <Route path='/dashboard/analytics' element={<PrivateRoute><Dashboard page='analytics' /></PrivateRoute>} />
        <Route path='/dashboard/recommendations' element={<PrivateRoute><Dashboard page='recommendations' /></PrivateRoute>} />
        <Route path='/dashboard/progress' element={<PrivateRoute><Dashboard page='progress' /></PrivateRoute>} />
      </Routes>
    </Router>
  )
}
