import { useMemo, useState } from 'react'
import './App.css'

type Status = 'idle' | 'error' | 'success'

const FEATURES = [
  {
    icon: '🚀',
    title: 'Launch in minutes',
    body: 'Spin up multi-channel campaigns from proven templates and ship on day one.',
  },
  {
    icon: '📈',
    title: 'Insights that matter',
    body: 'Track opens, clicks, and conversions in one live dashboard — no spreadsheets.',
  },
  {
    icon: '🤝',
    title: 'Built for teams',
    body: 'Draft, review, and approve together with comments and shared calendars.',
  },
]

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())
}

export default function App() {
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState<Status>('idle')
  const [members, setMembers] = useState(1287)

  const buttonLabel = useMemo(
    () => (status === 'success' ? "You're on the list 🎉" : 'Join the waitlist'),
    [status],
  )

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!isValidEmail(email)) {
      setStatus('error')
      return
    }
    setStatus('success')
    setMembers((count) => count + 1)
  }

  return (
    <div className="page">
      <header className="nav">
        <div className="brand">
          <img src="/vite.svg" alt="Momentum logo" width={28} height={28} />
          <span>Momentum</span>
        </div>
        <nav className="nav-links">
          <a href="#features">Features</a>
          <a href="#waitlist">Waitlist</a>
        </nav>
      </header>

      <main>
        <section className="hero">
          <span className="pill">Marketing, without the busywork</span>
          <h1>
            Turn campaign ideas into <span className="grad">launches</span>.
          </h1>
          <p className="subtitle">
            Momentum is the campaign workspace where marketers plan, build, and
            measure — all in one place. Ship faster, guess less.
          </p>

          <form id="waitlist" className="waitlist" onSubmit={handleSubmit} noValidate>
            <input
              type="email"
              aria-label="Email address"
              placeholder="you@company.com"
              value={email}
              onChange={(event) => {
                setEmail(event.target.value)
                if (status !== 'idle') setStatus('idle')
              }}
              className={status === 'error' ? 'invalid' : ''}
            />
            <button type="submit" className={status === 'success' ? 'done' : ''}>
              {buttonLabel}
            </button>
          </form>

          {status === 'error' && (
            <p className="hint error" role="alert">
              Please enter a valid email address.
            </p>
          )}
          {status === 'success' && (
            <p className="hint success" role="status">
              Thanks! We&apos;ll be in touch soon.
            </p>
          )}

          <p className="social-proof">
            <strong>{members.toLocaleString()}</strong> marketers already joined
          </p>
        </section>

        <section id="features" className="features">
          {FEATURES.map((feature) => (
            <article key={feature.title} className="feature-card">
              <div className="feature-icon" aria-hidden="true">
                {feature.icon}
              </div>
              <h3>{feature.title}</h3>
              <p>{feature.body}</p>
            </article>
          ))}
        </section>
      </main>

      <footer className="footer">
        <span>© {new Date().getFullYear()} Momentum</span>
        <span>Built with React + Vite</span>
      </footer>
    </div>
  )
}
