import { Check } from 'lucide-react'
import { plans } from '../data/mockData'
import { useApp } from '../context/AppContext'

export default function Billing() {
  const { plan, upgradePlan } = useApp()
  const current = plans.find((p) => p.id === plan)

  return (
    <div className="page">
      <header className="page-header">
        <div>
          <p className="eyebrow">Billing</p>
          <h1>Subscription</h1>
          <p className="muted">Stripe-powered plans — demo UI only.</p>
        </div>
      </header>

      <section className="card billing-current">
        <div>
          <p className="eyebrow">Current plan</p>
          <h2>{current?.name}</h2>
          <p className="price">
            ${current?.price}
            <span>/month</span>
          </p>
        </div>
        <span className="badge badge-green">Active</span>
      </section>

      <div className="plans-grid">
        {plans.map((p) => (
          <article key={p.id} className={`plan-card ${p.popular ? 'popular' : ''} ${plan === p.id ? 'current' : ''}`}>
            {p.popular && <span className="plan-tag">Most popular</span>}
            <h3>{p.name}</h3>
            <p className="plan-price">
              ${p.price}
              <span>/mo</span>
            </p>
            <ul>
              {p.features.map((f) => (
                <li key={f}>
                  <Check size={14} /> {f}
                </li>
              ))}
            </ul>
            <button
              type="button"
              className={`btn ${plan === p.id ? 'btn-secondary' : 'btn-primary'} btn-full`}
              onClick={() => upgradePlan(p.id)}
              disabled={plan === p.id}
            >
              {plan === p.id ? 'Current plan' : 'Upgrade with Stripe'}
            </button>
          </article>
        ))}
      </div>

      <section className="card">
        <h2>Payment method</h2>
        <div className="payment-row">
          <div>
            <strong>Visa ···· 4242</strong>
            <p className="muted">Expires 09/28</p>
          </div>
          <button type="button" className="btn btn-secondary" disabled>
            Update in Stripe
          </button>
        </div>
      </section>
    </div>
  )
}
