'use client'

import { useEffect, useRef } from 'react'

declare global {
  interface Window {
    google?: { accounts: { id: { initialize: (options: { client_id: string; callback: (response: { credential?: string }) => void }) => void; renderButton: (element: HTMLElement, options: Record<string, string>) => void } } }
  }
}

type GoogleAuthButtonProps = { onCredential: (credential: string) => void; onError: (message: string) => void }

export default function GoogleAuthButton({ onCredential, onError }: GoogleAuthButtonProps) {
  const buttonRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const button = buttonRef.current
    const clientId = process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID
    if (!button) return
    if (!clientId) { onError('Google sign-in is not configured.'); return }

    const render = () => {
      if (!window.google || !button.isConnected) { onError('Google sign-in could not load.'); return }
      window.google.accounts.id.initialize({
        client_id: clientId,
        callback: ({ credential }) => {
          if (!credential) { onError('Google did not return an ID token. Please try again.'); return }
          onCredential(credential)
        },
      })
      const width = Math.min(400, Math.max(200, button.clientWidth || 320))
      window.google.accounts.id.renderButton(button, { theme: 'outline', size: 'large', width: String(width) })
    }

    const existing = document.querySelector<HTMLScriptElement>('script[data-google-identity]')
    if (existing && window.google) render()
    else {
      const script = existing || document.createElement('script')
      script.src = 'https://accounts.google.com/gsi/client'
      script.async = true
      script.dataset.googleIdentity = 'true'
      script.onload = render
      script.onerror = () => onError('Google sign-in could not load. Check your connection and try again.')
      if (!existing) document.head.appendChild(script)
    }
  }, [onCredential, onError])

  return <div ref={buttonRef} id="google-sign-in-button" aria-label="Sign in with Google" />
}
