export const demoUser = {
  id: 'u1',
  email: 'alex@example.com',
  password: 'demo123',
  name: 'Alex Rivera',
  username: 'alexrivera',
  headline: 'Product designer & writer',
  bio: 'Building thoughtful products and sharing what I learn along the way. Daily Brief keeps my network in the loop.',
  location: 'Austin, TX',
  website: 'https://alexrivera.dev',
  avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&h=200&fit=crop',
  joinedAt: '2025-11-01',
}

export const plans = [
  {
    id: 'free',
    name: 'Free',
    price: 0,
    interval: 'month',
    features: ['Public profile', 'Weekly digest', 'Basic analytics'],
  },
  {
    id: 'pro',
    name: 'Pro',
    price: 12,
    interval: 'month',
    popular: true,
    features: [
      'Daily email to subscribers',
      'Custom send time',
      'Subscriber management',
      'Stripe payments',
      'Email open tracking',
    ],
  },
  {
    id: 'studio',
    name: 'Studio',
    price: 29,
    interval: 'month',
    features: ['Everything in Pro', 'Custom domain', 'Priority support', 'API access'],
  },
]

export const emailTopics = [
  'Product updates',
  'Writing & essays',
  'Book notes',
  'Career lessons',
  'Tools I use',
  'Behind the scenes',
]

export const defaultEmailSettings = {
  enabled: true,
  frequency: 'daily',
  sendTime: '07:30',
  timezone: 'America/Chicago',
  topics: ['Product updates', 'Writing & essays', 'Career lessons'],
  intro: 'Good morning — here is what I am thinking about today.',
  signature: '— Alex',
}

export const subscribers = [
  { id: 's1', email: 'jordan@company.com', name: 'Jordan Lee', since: '2026-01-12', status: 'active' },
  { id: 's2', email: 'sam@startup.io', name: 'Sam Patel', since: '2026-02-03', status: 'active' },
  { id: 's3', email: 'morgan@design.co', name: 'Morgan Kim', since: '2025-12-18', status: 'active' },
  { id: 's4', email: 'taylor@mail.com', name: 'Taylor Brooks', since: '2026-03-01', status: 'paused' },
]

export const emailHistory = [
  {
    id: 'e1',
    subject: 'Why small bets beat big launches',
    sentAt: '2026-06-17T07:30:00',
    opens: 142,
    clicks: 38,
    status: 'delivered',
    preview: 'I shipped three tiny experiments this week instead of one big feature...',
  },
  {
    id: 'e2',
    subject: 'Notes from a user interview marathon',
    sentAt: '2026-06-16T07:30:00',
    opens: 128,
    clicks: 29,
    status: 'delivered',
    preview: 'Five calls in two days taught me more than a month of assumptions...',
  },
  {
    id: 'e3',
    subject: 'The tool stack I actually use daily',
    sentAt: '2026-06-15T07:30:00',
    opens: 156,
    clicks: 51,
    status: 'delivered',
    preview: 'Notion, Linear, and one surprisingly good email app...',
  },
  {
    id: 'e4',
    subject: 'Draft — weekend reading list',
    sentAt: null,
    opens: 0,
    clicks: 0,
    status: 'scheduled',
    preview: 'Three essays on craft, one on pricing, and a podcast episode...',
  },
]

export const stackBadges = ['Next.js', 'Supabase', 'Stripe', 'Resend', 'Vercel']
