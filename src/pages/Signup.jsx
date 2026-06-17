import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Mail } from 'lucide-react'
import { useApp } from '../context/AppContext'

export default function Signup() {
  const { signup } = useApp()
  const navigate = useNavigate()
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    if (password.length < 6) {
      setError('Password must be at least 6 characters')
      return
    }
    signup({ name, email, password })
    navigate('/dashboard')
  }

  return (
    <div className="auth-page">
      <Link to="/" className="brand auth-brand">
        <Mail size={20} /> DailyBrief
      </Link>
      <div className="auth-card">
        <h1>Create your account</h1>
        <p>Set up your profile and start your daily email.</p>
        <form onSubmit={handleSubmit}>
          {error && <p className="form-error">{error}</p>}
          <label>
            Full name
            <input type="text" value={name} onChange={(e) => setName(e.target.value)} required />
          </label>
          <label>
            Email
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
          </label>
          <label>
            Password
            <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required minLength={6} />
          </label>
          <button type="submit" className="btn btn-primary btn-full">
            Create account
          </button>
        </form>
        <p className="auth-footer">
          Have an account? <Link to="/login">Log in</Link>
        </p>
      </div>
    </div>
  )
}
