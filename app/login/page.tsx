'use client'

import { type FormEvent, useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { ArrowLeft, ArrowRight, Eye, EyeOff, LockKeyhole, Mail, Sparkles } from 'lucide-react'
import AuthBackdrop from '@/components/auth-backdrop'
import AuthVisual from '@/components/auth-visual'
import styles from '@/components/auth-enhanced.module.css'

export default function LoginPage() {
  const router = useRouter()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [notice, setNotice] = useState('')

  function signIn(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const normalizedEmail = email.trim().toLowerCase()
    const name =
      normalizedEmail
        .split('@')[0]
        .split(/[._-]+/)
        .filter(Boolean)
        .map(part => part.charAt(0).toUpperCase() + part.slice(1))
        .join(' ') || 'Store user'
    try {
      sessionStorage.setItem('fieldnote-current-user', JSON.stringify({ name, email: normalizedEmail }))
      router.replace('/dashboard')
    } catch (error) {
      console.error('Unable to save the demo user profile for this session.', error)
      setNotice('Your profile could not be saved in this browser session. Please enable session storage and try again.')
    }
  }

  return (
    <main className={`login-page auth-page ${styles.authPage}`}>
      <AuthBackdrop />

      <div className={`auth-layout ${styles.authLayout}`}>
        <AuthVisual />
        <section className={`login-card auth-card ${styles.authCard}`} aria-labelledby="login-title">
          <div className="login-heading">
            <div className={styles.cardTopRow}>
              <span className="login-eyebrow">WELCOME BACK</span>
              <Link className={styles.backHome} href="/">
                <ArrowLeft size={12} /> Home
              </Link>
            </div>
            <h1 id="login-title">Sign in to your workspace</h1>
            <p>Manage your shelves, orders, and store operations.</p>
            <div className={styles.setupPills} aria-hidden="true">
              <span className={styles.setupPill}><i /> Demo workspace</span>
              <span className={styles.setupPill}><Sparkles size={11} /> Instant dashboard</span>
            </div>
          </div>

          <form className="login-form" onSubmit={signIn}>
            <label>
              Email address
              <span className="login-input-wrap">
                <Mail size={17} />
                <input
                  type="email"
                  name="email"
                  autoComplete="email"
                  placeholder="you@willowmarket.com"
                  value={email}
                  onChange={event => setEmail(event.target.value)}
                  required
                />
              </span>
            </label>
            <label>
              Password
              <span className="login-input-wrap">
                <LockKeyhole size={17} />
                <input
                  type={showPassword ? 'text' : 'password'}
                  name="password"
                  autoComplete="current-password"
                  placeholder="Enter your password"
                  value={password}
                  onChange={event => setPassword(event.target.value)}
                  required
                />
                <button
                  type="button"
                  className={styles.togglePassword}
                  onClick={() => setShowPassword(value => !value)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? <EyeOff size={15} /> : <Eye size={15} />}
                </button>
              </span>
            </label>
            <button type="submit" className={`button button-primary login-submit ${styles.authSubmit}`}>
              Sign in <ArrowRight size={16} />
            </button>
          </form>

          {notice && <p className="auth-notice" role="alert">{notice}</p>}
          <div className="auth-switch">New to Invenzo? <Link href="/signup">Create an account</Link></div>
          <p className="login-demo-note">Demo sign-in only. Authentication is not connected.</p>
        </section>
      </div>

      <p className={`login-footer ${styles.authFooter}`}>
        Good things grow here. · Move cursor or click backdrop for neon pulse
      </p>
    </main>
  )
}
