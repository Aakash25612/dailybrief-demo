import { useParams } from 'react-router-dom'
import { Link } from 'react-router-dom'
import { Globe, Mail, MapPin } from 'lucide-react'
import { demoUser } from '../data/mockData'
import { useApp } from '../context/AppContext'

export default function PublicProfile() {
  const { username } = useParams()
  const { profile, emailSettings } = useApp()
  const user = username === profile.username || username === 'alexrivera' ? profile : demoUser

  return (
    <div className="public-page">
      <nav className="public-nav">
        <Link to="/" className="brand">
          <Mail size={18} /> DailyBrief
        </Link>
        <Link to="/signup" className="btn btn-primary btn-sm">
          Create yours
        </Link>
      </nav>

      <article className="public-card">
        <img src={user.avatar} alt={user.name} className="avatar-xl" />
        <h1>{user.name}</h1>
        <p className="public-headline">{user.headline}</p>
        <p className="public-bio">{user.bio}</p>

        <div className="public-meta">
          {user.location && (
            <span>
              <MapPin size={14} /> {user.location}
            </span>
          )}
          {user.website && (
            <a href={user.website} target="_blank" rel="noopener noreferrer">
              <Globe size={14} /> {user.website.replace('https://', '')}
            </a>
          )}
        </div>

        <div className="subscribe-box">
          <h2>Get the daily email</h2>
          <p>@{user.username} sends a personal brief every morning.</p>
          <form
            className="subscribe-form"
            onSubmit={(e) => {
              e.preventDefault()
              alert('Demo only — production uses Supabase + email provider.')
            }}
          >
            <input type="email" placeholder="you@email.com" required />
            <button type="button" className="btn btn-primary">
              Subscribe
            </button>
          </form>
          <p className="muted tiny">Free to subscribe. Unsubscribe anytime.</p>
        </div>

        {emailSettings?.topics?.length > 0 && (
          <div className="topic-preview">
            <h3>Topics covered</h3>
            <div className="topic-grid">
              {emailSettings.topics.map((t) => (
                <span key={t} className="topic-pill">
                  {t}
                </span>
              ))}
            </div>
          </div>
        )}
      </article>
    </div>
  )
}
