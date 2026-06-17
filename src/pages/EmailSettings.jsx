import { emailTopics } from '../data/mockData'
import { useApp } from '../context/AppContext'

export default function EmailSettings() {
  const { emailSettings, updateEmailSettings, toggleTopic } = useApp()

  return (
    <div className="page">
      <header className="page-header">
        <div>
          <p className="eyebrow">Daily email</p>
          <h1>Email settings</h1>
          <p className="muted">Configure your daily digest — production uses Resend/SendGrid via Supabase edge functions.</p>
        </div>
        <label className="toggle">
          <input
            type="checkbox"
            checked={emailSettings.enabled}
            onChange={(e) => updateEmailSettings({ enabled: e.target.checked })}
          />
          <span>{emailSettings.enabled ? 'Enabled' : 'Paused'}</span>
        </label>
      </header>

      <section className="card">
        <h2>Schedule</h2>
        <div className="field-row">
          <label>
            Frequency
            <select
              value={emailSettings.frequency}
              onChange={(e) => updateEmailSettings({ frequency: e.target.value })}
            >
              <option value="daily">Daily</option>
              <option value="weekdays">Weekdays only</option>
              <option value="weekly">Weekly</option>
            </select>
          </label>
          <label>
            Send time
            <input
              type="time"
              value={emailSettings.sendTime}
              onChange={(e) => updateEmailSettings({ sendTime: e.target.value })}
            />
          </label>
          <label>
            Timezone
            <select
              value={emailSettings.timezone}
              onChange={(e) => updateEmailSettings({ timezone: e.target.value })}
            >
              <option value="America/Chicago">America/Chicago</option>
              <option value="America/New_York">America/New_York</option>
              <option value="America/Los_Angeles">America/Los_Angeles</option>
              <option value="Europe/London">Europe/London</option>
            </select>
          </label>
        </div>
      </section>

      <section className="card">
        <h2>Topics</h2>
        <p className="muted section-desc">What your daily email covers.</p>
        <div className="topic-grid">
          {emailTopics.map((topic) => (
            <button
              key={topic}
              type="button"
              className={`topic-btn ${emailSettings.topics.includes(topic) ? 'selected' : ''}`}
              onClick={() => toggleTopic(topic)}
            >
              {topic}
            </button>
          ))}
        </div>
      </section>

      <section className="card">
        <h2>Email content</h2>
        <label>
          Intro line
          <input
            type="text"
            value={emailSettings.intro}
            onChange={(e) => updateEmailSettings({ intro: e.target.value })}
          />
        </label>
        <label>
          Signature
          <input
            type="text"
            value={emailSettings.signature}
            onChange={(e) => updateEmailSettings({ signature: e.target.value })}
          />
        </label>
      </section>

      <section className="card preview-card">
        <h2>Preview</h2>
        <div className="email-preview">
          <p className="preview-subject">Subject: Your daily brief from Alex</p>
          <p>{emailSettings.intro}</p>
          <ul>
            {emailSettings.topics.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
          <p>{emailSettings.signature}</p>
        </div>
      </section>
    </div>
  )
}
