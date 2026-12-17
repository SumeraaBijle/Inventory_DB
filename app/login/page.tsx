'use client'

import { type FormEvent } from 'react'
import Link from 'next/link'
import { ArrowLeft, Sparkles } from 'lucide-react'
import AuthBackdrop from '@/components/auth-backdrop'
import AuthVisual from '@/components/auth-visual'
import styles from '@/components/auth-enhanced.module.css'
import { startDemoSession } from '@/lib/api'

function nameFromEmail(email: string) {
  const username = email.split('@')[0] ?? ''
  return username
    .split(/[._+\-\s]+/)
    .filter(Boolean)
    .map(part => part.charAt(0).toUpperCase() + part.slice(1))
    .join(' ') || 'Demo User'
}

export default function LoginPage() {
  const login = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    const identity = String(form.get('identity') ?? '').trim()
    const email = identity.includes('@') ? identity.toLowerCase() : 'demo@invenzo.local'
    startDemoSession(nameFromEmail(identity), email)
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

          <form className="login-form" onSubmit={login}>
            <label>Your name or email<span className="login-input-wrap"><input type="text" name="identity" autoComplete="email" placeholder="Your name or email" required /></span></label>
            <button type="submit" className={`button button-primary login-submit ${styles.authSubmit}`}>Sign in</button>
          </form>
          <div className="auth-switch">New to Invenzo? <Link href="/signup">Create an account</Link></div>
          <p className="login-demo-note">Demo sign-in uses sample data in this browser. No password or API connection is required.</p>
        </section>
      </div>

      <p className={`login-footer ${styles.authFooter}`}>
        Good things grow here. · Move cursor or click backdrop for neon pulse
      </p>
    </main>
  )
}
