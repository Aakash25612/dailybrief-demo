import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import {
  defaultEmailSettings,
  demoUser,
  emailHistory as defaultHistory,
  subscribers as defaultSubscribers,
} from '../data/mockData'

const STORAGE_KEY = 'dailybrief-demo'

function load() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? JSON.parse(raw) : null
  } catch {
    return null
  }
}

const AppContext = createContext(null)

export function AppProvider({ children }) {
  const saved = load()
  const [currentUser, setCurrentUser] = useState(saved?.currentUser ?? null)
  const [profile, setProfile] = useState(saved?.profile ?? { ...demoUser })
  const [emailSettings, setEmailSettings] = useState(saved?.emailSettings ?? { ...defaultEmailSettings })
  const [plan, setPlan] = useState(saved?.plan ?? 'pro')
  const [subscribers, setSubscribers] = useState(saved?.subscribers ?? defaultSubscribers)
  const [emailHistory, setEmailHistory] = useState(saved?.emailHistory ?? defaultHistory)

  useEffect(() => {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({ currentUser, profile, emailSettings, plan, subscribers, emailHistory }),
    )
  }, [currentUser, profile, emailSettings, plan, subscribers, emailHistory])

  const login = (email, password) => {
    if (email === demoUser.email && password === demoUser.password) {
      setCurrentUser({ ...demoUser })
      return { ok: true }
    }
    return { ok: false, error: 'Invalid email or password' }
  }

  const signup = ({ name, email, password }) => {
    const user = { ...demoUser, id: crypto.randomUUID(), name, email, password, username: email.split('@')[0] }
    setProfile(user)
    setCurrentUser(user)
    return { ok: true }
  }

  const logout = () => setCurrentUser(null)

  const updateProfile = (updates) => setProfile((p) => ({ ...p, ...updates }))

  const updateEmailSettings = (updates) => setEmailSettings((s) => ({ ...s, ...updates }))

  const toggleTopic = (topic) => {
    setEmailSettings((s) => ({
      ...s,
      topics: s.topics.includes(topic) ? s.topics.filter((t) => t !== topic) : [...s.topics, topic],
    }))
  }

  const upgradePlan = (planId) => setPlan(planId)

  const value = useMemo(
    () => ({
      currentUser,
      profile,
      emailSettings,
      plan,
      subscribers,
      emailHistory,
      login,
      signup,
      logout,
      updateProfile,
      updateEmailSettings,
      toggleTopic,
      upgradePlan,
    }),
    [currentUser, profile, emailSettings, plan, subscribers, emailHistory],
  )

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}

export function useApp() {
  const ctx = useContext(AppContext)
  if (!ctx) throw new Error('useApp must be used within AppProvider')
  return ctx
}
