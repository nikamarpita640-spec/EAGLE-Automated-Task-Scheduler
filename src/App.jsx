import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import LandingPage from './pages/LandingPage'
import LoginPage   from './pages/LoginPage'
import SignupPage  from './pages/SignupPage'
import Dashboard   from './pages/Dashboard'

function PrivateRoute({ children }) {
  const token = localStorage.getItem('eagle-token')
  return token ? children : <Navigate to="/login" replace />
}

function AboutPage() {
  return (
    <iframe
      src="/about.html"
      style={{ width: '100%', height: '100vh', border: 'none', display: 'block' }}
      title="About Eagle"
    />
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/"          element={<LandingPage />} />
        <Route path="/login"     element={<LoginPage />} />
        <Route path="/signup"    element={<SignupPage />} />
        <Route path="/about"     element={<AboutPage />} />
        <Route path="/dashboard" element={<PrivateRoute><Dashboard /></PrivateRoute>} />
        <Route path="*"          element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  )
}
