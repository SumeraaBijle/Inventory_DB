'use client'

import { Leaf } from 'lucide-react'
import ElectricLogo from './ElectricLogo'

export default function InvenzoLogo() {
  return (
    <span className="invenzo-logo" aria-hidden="true">
      <Leaf className="invenzo-logo-fallback" />
      <ElectricLogo
        src="/invenzo-mark.svg"
        color="#ecc7ff"
        glowColor="#ad6dff"
        scale={0.7}
        strands={4}
        bend={0.6}
        crackle={1.5}
        arcs={1}
        speed={2.5}
        interactive={false}
        theme="dark"
        onRender={undefined}
        className="invenzo-logo-effect"
        style={{ width: '100%', height: '100%' }}
      />
    </span>
  )
}
