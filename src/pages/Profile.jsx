import { useState } from 'react'
import { useApp } from '../context/AppContext'

export default function Profile() {
  const { profile, updateProfile } = useApp()
  const [form, setForm] = useState({ ...profile })
  const [saved, setSaved] = useState(false)

  const set = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }))

  const handleSubmit = (e) => {
    e.preventDefault()
    updateProfile(form)
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  return (
    <div className="page">
      <header className="page-header">
        <div>
          <p className="eyebrow">Profile</p>
          <h1>Edit your profile</h1>
          <p className="muted">This is what subscribers see on your public page.</p>
        </div>
      </header>

      <form className="card profile-form" onSubmit={handleSubmit}>
        <div className="profile-preview-row">
          <img src={form.avatar} alt="" className="avatar-lg" />
          <div>
            <strong>{form.name}</strong>
            <span className="muted">@{form.username}</span>
          </div>
        </div>

        <label>
          Display name
          <input type="text" value={form.name} onChange={set('name')} required />
        </label>
        <label>
          Username
          <input type="text" value={form.username} onChange={set('username')} required />
        </label>
        <label>
          Headline
          <input type="text" value={form.headline} onChange={set('headline')} />
        </label>
        <label>
          Bio
          <textarea rows={4} value={form.bio} onChange={set('bio')} />
        </label>
        <label>
          Location
          <input type="text" value={form.location} onChange={set('location')} />
        </label>
        <label>
          Website
          <input type="url" value={form.website} onChange={set('website')} />
        </label>

        <button type="submit" className="btn btn-primary">
          {saved ? 'Saved!' : 'Save profile'}
        </button>
      </form>
    </div>
  )
}
