import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Mail } from 'lucide-react'
import { useApp } from '../context/AppContext'

export default function Login() {
  const { login } = useApp()
  const navigate = useNavigate()
  const [email, setEmail] = useState('alex@example.com')
  const [password, setPassword] = useState('demo123')
  const [error, setError] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    const result = login(email, password)
    if (result.ok) navigate('/dashboard')
    else setError(result.error)
  }

  return (
    <div className="auth-page">
      <Link to="/" className="brand auth-brand">
        <Mail size={20} /> DailyBrief
      </Link>
      <div className="auth-card">
        <h1>Welcome back</h1>
        <p>Sign in to manage your profile and daily email.</p>
        <form onSubmit={handleSubmit}>
          {error && <p className="form-error">{error}</p>}
          <label>
            Email
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
          </label>
          <label>
            Password
            <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
          </label>
          <button type="submit" className="btn btn-primary btn-full">
            Log in
          </button>
        </form>
        <p className="auth-footer">
          No account? <Link to="/signup">Sign up</Link>
        </p>
      </div>
    </div>
  )
}
