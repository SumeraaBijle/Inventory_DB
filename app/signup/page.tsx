'use client'

import { type FormEvent, useCallback, useMemo, useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { ArrowLeft, ArrowRight, Building2, Eye, EyeOff, LockKeyhole, Mail, Sparkles, UserRound } from 'lucide-react'
import AuthBackdrop from '@/components/auth-backdrop'
import AuthVisual from '@/components/auth-visual'
import styles from '@/components/auth-enhanced.module.css'
import GoogleAuthButton from '@/components/google-auth-button'
import { apiFetch, saveAccessToken } from '@/lib/api'

export default function SignupPage() {
  const router = useRouter()
  const [notice, setNotice] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)

  const strength = useMemo(() => {
    if (!password) return { level: 0, label: 'Minimum 8 characters' }
    let score = 0
    if (password.length >= 8) score += 1
    if (/[A-Z]/.test(password) && /[a-z]/.test(password)) score += 1
    if (/\d/.test(password)) score += 1
    if (/[^A-Za-z0-9]/.test(password) || password.length >= 12) score += 1
    const labels = ['Keep typing…', 'Weak', 'Fair', 'Good', 'Strong']
    return { level: Math.max(1, score), label: labels[score] || 'Fair' }
  }, [password])

  async function createAccount(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setLoading(true); setNotice('')
    const form = new FormData(event.currentTarget)
    try {
      const result = await apiFetch<{ access: string }>('/api/auth/register/', { method: 'POST', body: JSON.stringify({ name: form.get('name'), store_name: form.get('store'), email: form.get('email'), password: form.get('password') }) })
      saveAccessToken(result.access)
      router.replace('/dashboard')
      router.refresh()
    } catch (error) { setNotice(error instanceof Error ? error.message : 'Account creation failed.') }
    finally { setLoading(false) }
  }

  const googleSignup = useCallback(async (credential: string) => {
    setLoading(true); setNotice('')
    try {
      const result = await apiFetch<{ access: string }>('/api/auth/google/', { method: 'POST', body: JSON.stringify({ id_token: credential }) })
      if (!result.access) throw new Error('Google sign-up did not return an application token.')
      saveAccessToken(result.access)
      router.replace('/dashboard')
      router.refresh()
    }
    catch (error) { setNotice(error instanceof Error ? error.message : 'Google sign-up failed.') }
    finally { setLoading(false) }
  }, [router])

  return (
    <main className={`login-page auth-page ${styles.authPage}`}>
      <AuthBackdrop />

      <div className={`auth-layout ${styles.authLayout}`}>
        <AuthVisual />
        <section className={`login-card auth-card ${styles.authCard}`} aria-labelledby="signup-title">
          <div className="login-heading">
            <div className={styles.cardTopRow}>
              <span className="login-eyebrow">GET STARTED</span>
              <Link className={styles.backHome} href="/">
                <ArrowLeft size={12} /> Home
              </Link>
            </div>
            <h1 id="signup-title">Create your workspace</h1>
            <p>Set up your details to get started with Invenzo.</p>
            <div className={styles.setupPills} aria-hidden="true">
              <span className={styles.setupPill}><i /> Instant preview</span>
              <span className={styles.setupPill}><Sparkles size={11} /> Interactive store view</span>
            </div>
          </div>

          <form className="login-form" onSubmit={createAccount}>
            <label>
              Your name
              <span className="login-input-wrap">
                <UserRound size={17} />
                <input type="text" name="name" autoComplete="name" placeholder="Your full name" required />
              </span>
            </label>
            <label>
              Store name
              <span className="login-input-wrap">
                <Building2 size={17} />
                <input type="text" name="store" autoComplete="organization" placeholder="Your store or business" required />
              </span>
            </label>
            <label>
              Email address
              <span className="login-input-wrap">
                <Mail size={17} />
                <input type="email" name="email" autoComplete="email" placeholder="you@example.com" required />
              </span>
            </label>
            <label>
              Password
              <span className="login-input-wrap">
                <LockKeyhole size={17} />
                <input
                  type={showPassword ? 'text' : 'password'}
                  name="password"
                  autoComplete="new-password"
                  placeholder="Create a password"
                  minLength={8}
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
              <div className={styles.strengthRow}>
                <div className={styles.strengthBars} data-level={strength.level} aria-hidden="true">
                  <span /><span /><span /><span />
                </div>
                <span className={styles.strengthLabel}>{strength.label}</span>
              </div>
            </label>
            <button type="submit" className={`button button-primary login-submit ${styles.authSubmit}`} disabled={loading}>
              {loading ? 'Creating account…' : <>Create account <ArrowRight size={16} /></>}
            </button>
          </form>

          <div className="auth-divider"><span>or continue with</span></div>
          <GoogleAuthButton onCredential={googleSignup} onError={setNotice} />

          {notice && <p className="auth-notice" role="status">{notice}</p>}
          <div className="auth-switch">Already have an account? <Link href="/login">Sign in</Link></div>
          <p className="login-demo-note">Demo form only. Authentication is not connected.</p>
        </section>
      </div>

      <p className={`login-footer ${styles.authFooter}`}>
        Good things grow here. · Move cursor or click backdrop for neon pulse
      </p>
    </main>
  )
}
