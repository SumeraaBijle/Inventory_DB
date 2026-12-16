'use client'

import NeonGlyphs from '@/components/NeonGlyphs'
import styles from './auth-enhanced.module.css'

const NEON_COLORS = ['#c084fc', '#64e2c1', '#a855f7', '#6fd6f7', '#e879f9']

/** Full-viewport NeonGlyphs backdrop shared by the login and signup pages. */
export default function AuthBackdrop() {
  return (
    <div className={styles.backdrop} aria-hidden="true">
      <NeonGlyphs
        className={styles.backdropGlyphs}
        colors={NEON_COLORS}
        // Keep the decorative layer light enough that form interaction stays responsive.
        cellSize={24}
        depth={10}
        tilt={28}
        turn={-5}
        perspective={64}
        sway={0.35}
        density={0.1}
        speed={0.08}
        trails={0.12}
        glow={0.55}
        flicker={0.3}
        scramble={0.3}
        brightness={1}
        fade={0.65}
        aberration={0.25}
        dpr={1}
        mouseInteraction={true}
        burstOnClick={true}
      />
      <div className={styles.backdropVignette} />
    </div>
  )
}
