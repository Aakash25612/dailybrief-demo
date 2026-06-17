import { Link } from 'react-router-dom'
import { ArrowRight, Mail, MousePointerClick, Users } from 'lucide-react'
import { plans } from '../data/mockData'
import { useApp } from '../context/AppContext'

export default function Dashboard() {
  const { profile, emailSettings, plan, subscribers, emailHistory } = useApp()
  const currentPlan = plans.find((p) => p.id === plan)
  const delivered = emailHistory.filter((e) => e.status === 'delivered')
  const totalOpens = delivered.reduce((s, e) => s + e.opens, 0)
  const activeSubs = subscribers.filter((s) => s.status === 'active').length

  return (
    <div className="page">
      <header className="page-header">
        <div>
          <p className="eyebrow">Dashboard</p>
          <h1>Good morning, {profile.name.split(' ')[0]}</h1>
          <p className="muted">
            {emailSettings.enabled
              ? `Next email scheduled for ${emailSettings.sendTime} ${emailSettings.timezone.split('/')[1]}`
              : 'Daily email is paused'}
          </p>
        </div>
        <span className="badge">{currentPlan?.name} plan</span>
      </header>

      <div className="stat-grid">
        <div className="stat-card">
          <Users size={18} />
          <strong>{activeSubs}</strong>
          <span>Active subscribers</span>
        </div>
        <div className="stat-card">
          <Mail size={18} />
          <strong>{delivered.length}</strong>
          <span>Emails sent (30d)</span>
        </div>
        <div className="stat-card">
          <MousePointerClick size={18} />
          <strong>{totalOpens}</strong>
          <span>Total opens</span>
        </div>
      </div>

      <section className="card">
        <div className="card-head">
          <h2>Recent emails</h2>
          <Link to="/email" className="link-sm">
            Manage <ArrowRight size={14} />
          </Link>
        </div>
        <div className="email-list">
          {emailHistory.slice(0, 4).map((e) => (
            <div key={e.id} className="email-row">
              <div>
                <strong>{e.subject}</strong>
                <p className="muted">{e.preview}</p>
              </div>
              <div className="email-meta">
                <span className={`status status-${e.status}`}>{e.status}</span>
                {e.sentAt && <span className="muted">{new Date(e.sentAt).toLocaleDateString()}</span>}
                {e.status === 'delivered' && (
                  <span className="muted">
                    {e.opens} opens · {e.clicks} clicks
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      <div className="two-col">
        <section className="card">
          <h2>Quick actions</h2>
          <div className="action-list">
            <Link to="/profile" className="action-item">
              Edit profile <ArrowRight size={14} />
            </Link>
            <Link to="/email" className="action-item">
              Email settings <ArrowRight size={14} />
            </Link>
            <Link to="/billing" className="action-item">
              Manage subscription <ArrowRight size={14} />
            </Link>
            <Link to={`/u/${profile.username}`} className="action-item">
              View public page <ArrowRight size={14} />
            </Link>
          </div>
        </section>

        <section className="card">
          <h2>Subscribers</h2>
          <ul className="subscriber-list">
            {subscribers.slice(0, 4).map((s) => (
              <li key={s.id}>
                <span>{s.name}</span>
                <span className={`status status-${s.status}`}>{s.status}</span>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  )
}
