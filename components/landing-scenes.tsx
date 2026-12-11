'use client'

import dynamic from 'next/dynamic'
import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import type { LandingSceneKind } from './landing-scenes-canvas'

const SceneCanvas = dynamic(() => import('./landing-scenes-canvas'), { ssr: false })

function DashboardHeroFallback() {
  return <svg className="dashboard-scene-fallback" viewBox="0 0 560 250" role="img" aria-label="Illustration of a warehouse rack, inventory cartons, barcode scanner, and delivery van">
    <defs><linearGradient id="rackGlow" x1="0" x2="1"><stop stopColor="#76549d"/><stop offset="1" stopColor="#c58af0"/></linearGradient><linearGradient id="vanGlow" x1="0" x2="1"><stop stopColor="#8d59b2"/><stop offset="1" stopColor="#5bd7c0"/></linearGradient></defs>
    <ellipse cx="305" cy="211" rx="215" ry="20" fill="#9e63cf" opacity=".13"/>
    <g fill="none" stroke="url(#rackGlow)" strokeWidth="8" strokeLinejoin="round"><path d="M118 32v168M310 32v168M118 75h192M118 130h192M118 185h192"/></g>
    <g stroke="#ead9f5" strokeOpacity=".25" strokeWidth="1"><rect x="137" y="42" width="58" height="30" rx="5" fill="#8a62ac"/><rect x="207" y="42" width="78" height="30" rx="5" fill="#aa78ca"/><rect x="137" y="96" width="74" height="30" rx="5" fill="#a174c1"/><rect x="221" y="96" width="64" height="30" rx="5" fill="#8c66ad"/><rect x="137" y="151" width="55" height="30" rx="5" fill="#8c66ad"/><rect x="202" y="151" width="83" height="30" rx="5" fill="#aa78ca"/></g>
    <g transform="translate(348 126) rotate(-14)"><rect width="82" height="25" rx="12" fill="#362a45" stroke="#c18de7" strokeWidth="2"/><path d="M26 24l-6 39 32 5 10-43" fill="#694c83" stroke="#bb89df" strokeWidth="2"/><path d="M7 8h17" stroke="#63e5d4" strokeWidth="3"/></g>
    <g transform="translate(360 174)"><path d="M0 12q0-10 10-10h69l18 17h23q8 0 8 8v21H0z" fill="url(#vanGlow)" stroke="#d7b3f0" strokeWidth="2"/><path d="M79 5v18h34L95 5z" fill="#9ee9df" opacity=".85"/><circle cx="27" cy="50" r="11" fill="#191520" stroke="#d0b9e0" strokeWidth="4"/><circle cx="101" cy="50" r="11" fill="#191520" stroke="#d0b9e0" strokeWidth="4"/></g>
    <circle cx="333" cy="44" r="6" fill="#63e5d4"/><circle cx="455" cy="99" r="5" fill="#c58af0"/>
  </svg>
}

export default function LandingScene({ kind, className = '' }: { kind: LandingSceneKind; className?: string }) {
  const [visible, setVisible] = useState(false)
  const [staticMode, setStaticMode] = useState(false)
  const [loaded, setLoaded] = useState(false)

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    const smallScreen = window.matchMedia('(max-width: 700px)')
    const lowEnd = (navigator as Navigator & { deviceMemory?: number }).deviceMemory
    setStaticMode(reducedMotion.matches || smallScreen.matches || (lowEnd !== undefined && lowEnd <= 4) || navigator.hardwareConcurrency <= 4)
    const mediaChange = () => setStaticMode(reducedMotion.matches || smallScreen.matches)
    reducedMotion.addEventListener('change', mediaChange)
    const node = document.getElementById(`landing-scene-${kind}-${className.replaceAll(' ', '-')}`)
    if (!node) return () => reducedMotion.removeEventListener('change', mediaChange)
    const observer = new IntersectionObserver(([entry]) => {
      setVisible(entry.isIntersecting)
      if (entry.isIntersecting) setLoaded(true)
    }, { rootMargin: kind === 'cta' ? '0px' : '120px 0px', threshold: .05 })
    observer.observe(node)
    return () => { observer.disconnect(); reducedMotion.removeEventListener('change', mediaChange) }
  }, [kind, className])

  const id = `landing-scene-${kind}-${className.replaceAll(' ', '-')}`
  return <motion.div id={id} className={`landing-scene ${className}`} aria-hidden="true" initial={staticMode ? false : { opacity: 0, y: 18, scale: .97 }} whileInView={staticMode ? undefined : { opacity: 1, y: 0, scale: 1 }} viewport={{ once: true, amount: .12 }} transition={{ duration: .7, ease: [.2, .75, .25, 1] }}>
    {staticMode && kind === 'dashboard' && <DashboardHeroFallback />}
    {!staticMode && loaded && <SceneCanvas kind={kind} active={visible} />}
  </motion.div>
}
