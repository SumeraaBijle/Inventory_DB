'use client'

import { type FormEvent, useCallback, useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { ArrowLeft, Sparkles } from 'lucide-react'
import AuthBackdrop from '@/components/auth-backdrop'
import AuthVisual from '@/components/auth-visual'
import styles from '@/components/auth-enhanced.module.css'
import { apiFetch, saveAccessToken } from '@/lib/api'
import GoogleAuthButton from '@/components/google-auth-button'

export default function LoginPage() {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [notice, setNotice] = useState('')

  const googleLogin = useCallback(async (credential: string) => {
    setLoading(true); setNotice('')
    try {
      const result = await apiFetch<{ access: string }>('/api/auth/google/', { method: 'POST', body: JSON.stringify({ id_token: credential }) })
      if (!result.access) throw new Error('Google sign-in did not return an application token.')
      saveAccessToken(result.access)
      router.replace('/dashboard')
      router.refresh()
    }
    catch (error) { setNotice(error instanceof Error ? error.message : 'Google sign-in failed.') }
    finally { setLoading(false) }
  }, [router])

  const login = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault(); setLoading(true); setNotice('')
    const form = new FormData(event.currentTarget)
    try {
      const result = await apiFetch<{ access: string }>('/api/auth/login/', { method: 'POST', body: JSON.stringify({ email: form.get('email'), password: form.get('password') }) })
      saveAccessToken(result.access)
      router.replace('/dashboard')
      router.refresh()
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

          {notice && <p className="auth-notice" role="alert">{notice}</p>}
          <div className="auth-switch">New to Invenzo? <Link href="/signup">Create an account</Link></div>
          <p className="login-demo-note">Your Google ID token is verified by the Django API; application tokens are issued after verification.</p>
        </section>
      </div>

      <p className={`login-footer ${styles.authFooter}`}>
        Good things grow here. · Move cursor or click backdrop for neon pulse
      </p>
    </main>
  )
}
