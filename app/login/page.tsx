'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { ArrowLeft, Sparkles } from 'lucide-react'
import AuthBackdrop from '@/components/auth-backdrop'
import AuthVisual from '@/components/auth-visual'
import styles from '@/components/auth-enhanced.module.css'
import { apiFetch, saveAccessToken } from '@/lib/api'

declare global { interface Window { google?: { accounts: { id: { initialize: (options: { client_id: string; callback: (response: { credential: string }) => void }) => void; renderButton: (element: HTMLElement, options: Record<string, string>) => void } } } } }

export default function LoginPage() {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [notice, setNotice] = useState('')

  useEffect(() => {
    const script = document.createElement('script'); script.src = 'https://accounts.google.com/gsi/client'; script.async = true; script.onload = () => {
      const clientId = process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID
      const button = document.getElementById('google-sign-in-button')
      if (!clientId || !button || !window.google) return
      window.google.accounts.id.initialize({ client_id: clientId, callback: async ({ credential }) => {
        setLoading(true); setNotice('')
        try { const result = await apiFetch<{ access: string }>('/api/auth/google/', { method: 'POST', body: JSON.stringify({ id_token: credential }) }); saveAccessToken(result.access); router.replace('/dashboard') }
        catch (error) { setNotice(error instanceof Error ? error.message : 'Google sign-in failed.') }
        finally { setLoading(false) }
      } }); window.google.accounts.id.renderButton(button, { theme: 'outline', size: 'large', width: '320' })
    }; document.head.appendChild(script); return () => script.remove()
  }, [router])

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

          <div className="login-form"><div id="google-sign-in-button" aria-label="Sign in with Google" />{loading && <p>Signing you in…</p>}</div>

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
