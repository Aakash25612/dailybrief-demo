import { Link, NavLink, Outlet, useNavigate } from 'react-router-dom'
import { LogOut, Mail } from 'lucide-react'
import { useApp } from '../context/AppContext'

const nav = [
  { to: '/dashboard', label: 'Dashboard', end: true },
  { to: '/profile', label: 'Profile' },
  { to: '/email', label: 'Daily email' },
  { to: '/billing', label: 'Billing' },
]

export default function Layout() {
  const { currentUser, profile, logout } = useApp()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  return (
    <div className="app">
      {currentUser ? (
        <header className="topbar">
          <Link to="/dashboard" className="brand">
            <Mail size={20} />
            DailyBrief
          </Link>
          <nav className="nav">
            {nav.map(({ to, label, end }) => (
              <NavLink key={to} to={to} end={end} className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>
                {label}
              </NavLink>
            ))}
          </nav>
          <div className="topbar-right">
            <Link to={`/u/${profile.username}`} className="public-link">
              View public profile
            </Link>
            <img src={profile.avatar} alt="" className="avatar-sm" />
            <button type="button" className="icon-btn" onClick={handleLogout} aria-label="Sign out">
              <LogOut size={16} />
            </button>
          </div>
        </header>
      ) : null}
      <main className="main">
        <Outlet />
      </main>
    </div>
  )
}
