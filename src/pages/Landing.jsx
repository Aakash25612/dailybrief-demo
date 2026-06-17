import { Link } from 'react-router-dom'
import { ArrowRight, CreditCard, Mail, User, Zap } from 'lucide-react'
import { stackBadges } from '../data/mockData'

const features = [
  {
    icon: User,
    title: 'Personal profile',
    text: 'A public page that showcases who you are — bio, links, and what subscribers can expect.',
  },
  {
    icon: Mail,
    title: 'Daily email digest',
    text: 'Schedule a personal email to your audience every day with topics you choose and custom send times.',
  },
  {
    icon: CreditCard,
    title: 'Stripe subscriptions',
    text: 'Monetize with Pro plans. Stripe handles checkout, billing, and subscription management.',
  },
]

export default function Landing() {
  return (
    <div className="landing">
      <nav className="landing-nav">
        <span className="brand">
          <Mail size={20} /> DailyBrief
        </span>
        <div className="landing-nav-actions">
          <Link to="/login" className="btn btn-ghost">
            Log in
          </Link>
          <Link to="/signup" className="btn btn-primary">
            Get started
          </Link>
        </div>
      </nav>

      <section className="hero">
        <span className="pill">
          <Zap size={14} /> Personal profile + daily email
        </span>
        <h1>
          Your profile.
          <br />
          Your daily email.
          <br />
          One simple app.
        </h1>
        <p>
          Build a personal profile, grow subscribers, and send a daily email on autopilot. Payments powered by Stripe —
          profiles and auth on Supabase.
        </p>
        <div className="hero-actions">
          <Link to="/signup" className="btn btn-primary btn-lg">
            Start free
            <ArrowRight size={18} />
          </Link>
          <Link to="/u/alexrivera" className="btn btn-secondary btn-lg">
            See example profile
          </Link>
        </div>
        <div className="stack-row">
          {stackBadges.map((s) => (
            <span key={s} className="stack-badge">
              {s}
            </span>
          ))}
        </div>
      </section>

      <section className="features">
        {features.map(({ icon: Icon, title, text }) => (
          <article key={title} className="feature-card">
            <div className="feature-icon">
              <Icon size={22} />
            </div>
            <h3>{title}</h3>
            <p>{text}</p>
          </article>
        ))}
      </section>

      <section className="cta">
        <h2>6-week MVP scope</h2>
        <p>Auth, profiles, email scheduling UI, subscriber list, and Stripe checkout — this demo previews the full experience.</p>
        <Link to="/login" className="btn btn-primary">
          Try the demo
        </Link>
        <p className="demo-hint">Demo login: alex@example.com / demo123</p>
      </section>
    </div>
  )
}
