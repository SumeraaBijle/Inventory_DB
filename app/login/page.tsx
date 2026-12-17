'use client'

import { type FormEvent, useCallback, useState } from 'react'
import Link from 'next/link'
import { ArrowLeft, Sparkles } from 'lucide-react'
import AuthBackdrop from '@/components/auth-backdrop'
import AuthVisual from '@/components/auth-visual'
import styles from '@/components/auth-enhanced.module.css'
import { apiFetch, completeSignIn, startDemoSession } from '@/lib/api'
import GoogleAuthButton from '@/components/google-auth-button'

export default function LoginPage() {
  const [loading, setLoading] = useState(false)
  const [notice, setNotice] = useState('')

  const googleLogin = useCallback(async (credential: string) => {
    setLoading(true); setNotice('')
    try {
      const result = await apiFetch<{ access: string; user?: { email?: string; first_name?: string; last_name?: string; given_name?: string; family_name?: string } }>('/api/auth/google/', { method: 'POST', body: JSON.stringify({ id_token: credential }) })
      completeSignIn(result)
      return
    }
    catch (error) { setNotice(error instanceof Error ? error.message : 'Google sign-in failed.') }
    finally { setLoading(false) }
  }, [])

  const login = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault(); setLoading(true); setNotice('')
    const form = new FormData(event.currentTarget)
    try {
      const result = await apiFetch<{ access: string; user?: { email?: string; first_name?: string; last_name?: string; given_name?: string; family_name?: string } }>('/api/auth/login/', { method: 'POST', body: JSON.stringify({ email: form.get('email'), password: form.get('password') }) })
      completeSignIn(result)
      return
    }
    catch (error) { setNotice(error instanceof Error ? error.message : 'Sign-in failed.') }
    finally { setLoading(false) }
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
            <label>Email address<span className="login-input-wrap"><input type="email" name="email" autoComplete="email" placeholder="you@example.com" required /></span></label>
            <label>Password<span className="login-input-wrap"><input type="password" name="password" autoComplete="current-password" placeholder="Your password" required /></span></label>
            <button type="submit" className={`button button-primary login-submit ${styles.authSubmit}`} disabled={loading}>{loading ? 'Signing in…' : 'Sign in'}</button>
          </form>
          <div className="auth-divider"><span>or continue with</span></div>
          <GoogleAuthButton onCredential={googleLogin} onError={setNotice} />
          <button type="button" className={`button button-light login-submit ${styles.demoAccess}`} onClick={startDemoSession}>
            <Sparkles size={15} /> Continue with demo data
          </button>

          {notice && <p className="auth-notice" role="alert">{notice}</p>}
          <div className="auth-switch">New to Invenzo? <Link href="/signup">Create an account</Link></div>
          <p className="login-demo-note">Google sign-in verifies your account with the Django API. Demo access uses sample data in this browser.</p>
        </section>
      </div>

      <p className={`login-footer ${styles.authFooter}`}>
        Good things grow here. · Move cursor or click backdrop for neon pulse
      </p>
    </main>
  )
}
