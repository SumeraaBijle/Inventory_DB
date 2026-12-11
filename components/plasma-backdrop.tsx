'use client'

import PlasmaWave from './PlasmaWave'

type PlasmaBackdropProps = {
  className: string
}

export default function PlasmaBackdrop({ className }: PlasmaBackdropProps) {
  return (
    <div className={`plasma-backdrop ${className}`} aria-hidden="true">
      <PlasmaWave
        colors={['#A855F7', '#06B6D4']}
        speed={0.7}
        bend1={1}
        bend2={0.5}
        thickness={0.3}
        brightness={1.15}
        glow={1.15}
        core={0.6}
        quality={0.55}
        mouseInteraction={false}
        opacity={0.78}
        dpr={undefined}
      />
    </div>
  )
}
