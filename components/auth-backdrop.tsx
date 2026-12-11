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
        cellSize={18}
        depth={14}
        tilt={28}
        turn={-5}
        perspective={64}
        sway={0.55}
        density={0.14}
        speed={0.16}
        trails={0.28}
        glow={0.95}
        flicker={0.55}
        scramble={0.55}
        brightness={1.12}
        fade={0.55}
        aberration={0.6}
        mouseInteraction={true}
        burstOnClick={true}
      />
      <div className={styles.backdropVignette} />
    </div>
  )
}
