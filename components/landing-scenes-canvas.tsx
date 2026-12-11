'use client'

import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { ContactShadows, Float } from '@react-three/drei'
import { useRef, type PropsWithChildren } from 'react'
import type { Group } from 'three'
import Carton from './models/Carton'
import WarehouseRack from './models/WarehouseRack'
import HandScanner from './models/HandScanner'
import MilkCarton from './models/MilkCarton'
import ExpiryCalendar from './models/ExpiryCalendar'
import DeliveryVan from './models/DeliveryVan'
import Checklist from './models/Checklist'
import SupplierCard from './models/SupplierCard'

export type LandingSceneKind = 'hero' | 'dashboard' | 'inventory' | 'expiry' | 'supplier' | 'workflow' | 'cta'

function GentleMotion({ children, speed = .55 }: PropsWithChildren<{ speed?: number }>) {
  const group = useRef<Group>(null)
  const pointer = useThree(state => state.pointer)
  useFrame(({ clock }) => {
    if (!group.current) return
    const time = clock.elapsedTime * speed
    group.current.rotation.y = Math.sin(time * .35) * .12 + pointer.x * .07
    group.current.rotation.x = -pointer.y * .035
    group.current.position.y = Math.sin(time) * .07
  })
  return <group ref={group}>{children}</group>
}

function AssemblyStack() {
  const left = useRef<Group>(null)
  const right = useRef<Group>(null)
  const top = useRef<Group>(null)
  useFrame(({ clock }) => {
    const t = Math.min(1, clock.elapsedTime / 1.15)
    const ease = 1 - Math.pow(1 - t, 3)
    if (left.current) left.current.position.set(-1.35 + .93 * ease, -.44, 0)
    if (right.current) right.current.position.set(1.35 - .93 * ease, -.44, 0)
    if (top.current) top.current.position.set(0, 1.15 - .99 * ease, 0)
  })
  return <group scale={.75}>
    <group ref={left}><Carton scale={.95} /></group>
    <group ref={right}><Carton scale={.95} /></group>
    <group ref={top}><Carton scale={.95} /></group>
  </group>
}

function SceneContent({ kind }: { kind: LandingSceneKind }) {
  if (kind === 'dashboard') return <GentleMotion speed={.32}><group scale={.66}>
    <WarehouseRack />
    <Float speed={1} rotationIntensity={.2} floatIntensity={.35}><group position={[1.2,.65,.2]} scale={.7}><Carton /></group></Float>
    <Float speed={1.4} rotationIntensity={.4} floatIntensity={.4}><group position={[1.25,-.5,.25]} scale={.62}><HandScanner /></group></Float>
    <Float speed={.8} rotationIntensity={.08} floatIntensity={.2}><group position={[2.05,-.4,-.35]} scale={.43}><DeliveryVan /></group></Float>
    <Float speed={1.1} floatIntensity={.4}><group position={[-1.25,.2,.45]} scale={.45}><MilkCarton /></group></Float>
  </group></GentleMotion>
  if (kind === 'hero') return <GentleMotion speed={.4}><group scale={.92}>
    <WarehouseRack />
    <Float speed={1.2} rotationIntensity={.3} floatIntensity={.5}><group position={[1.22, .72, .25]} scale={.72}><Carton /></group></Float>
    <Float speed={1.5} rotationIntensity={.7} floatIntensity={.45}><group position={[1.35, -.55, .25]} scale={.7}><HandScanner /></group></Float>
    <Float speed={1.1} rotationIntensity={.3} floatIntensity={.6}><mesh position={[-1.15, .3, .45]}><sphereGeometry args={[.14, 16, 12]} /><meshStandardMaterial color="#cf80eb" emissive="#913cc6" emissiveIntensity={.65} roughness={.25} /></mesh></Float>
    <Float speed={1.4} rotationIntensity={.4} floatIntensity={.7}><mesh position={[1.1, .2, -.4]}><sphereGeometry args={[.1, 16, 12]} /><meshStandardMaterial color="#6ce4d1" emissive="#219d97" emissiveIntensity={.55} roughness={.25} /></mesh></Float>
  </group></GentleMotion>
  if (kind === 'inventory') return <GentleMotion><group scale={.55}><WarehouseRack /><mesh position={[1.12, .58, .15]}><boxGeometry args={[.07, .64, .05]} /><meshStandardMaterial color="#65dfc8" emissive="#3ebaa8" emissiveIntensity={.4} /></mesh><mesh position={[1.12, .12, .15]}><boxGeometry args={[.07, .24, .05]} /><meshStandardMaterial color="#b576df" emissive="#8c40ba" emissiveIntensity={.45} /></mesh></group></GentleMotion>
  if (kind === 'expiry') return <GentleMotion><group scale={.75}><ExpiryCalendar /><Float speed={1.2} floatIntensity={.5} rotationIntensity={.2}><group position={[.65, -.15, .25]} scale={.75}><MilkCarton /></group></Float></group></GentleMotion>
  if (kind === 'supplier') return <GentleMotion><group scale={.72}><DeliveryVan /><Float speed={1.1} floatIntensity={.35} rotationIntensity={.12}><group position={[-.8, .5, .22]} scale={.6}><SupplierCard /></group></Float></group></GentleMotion>
  if (kind === 'workflow') return <GentleMotion><group scale={.59}>
    <group position={[-1.7, 0, 0]}><Carton position={[-.25, -.14, 0]} scale={.78} /><Float speed={1.1} floatIntensity={.28}><group position={[.22, .37, .05]} scale={.7}><Carton /></group></Float></group>
    <group position={[0, 0, 0]}><HandScanner /><mesh position={[-.65, .42, -.1]} rotation={[0, 0, -.15]}><boxGeometry args={[.38, .56, .04]} /><meshStandardMaterial color="#c5a4dc" roughness={.7} /></mesh><mesh position={[-.65, .42, -.07]}><boxGeometry args={[.23, .12, .012]} /><meshStandardMaterial color="#46334f" roughness={.45} /></mesh></group>
    <group position={[1.55, 0, 0]}><Checklist /><Float speed={.9} floatIntensity={.3}><mesh position={[.58, .28, .1]}><sphereGeometry args={[.15, 18, 14]} /><meshStandardMaterial color="#68dbc7" emissive="#34a994" emissiveIntensity={.4} roughness={.3} /></mesh></Float></group>
  </group></GentleMotion>
  return <GentleMotion speed={.35}><AssemblyStack /></GentleMotion>
}

export default function LandingSceneCanvas({ kind, active }: { kind: LandingSceneKind; active: boolean }) {
  return <Canvas aria-hidden="true" dpr={[1, 1.75]} frameloop={active ? 'always' : 'never'} camera={{ position: [0, 0, kind === 'dashboard' ? 7 : 5], fov: kind === 'dashboard' ? 38 : 36 }} gl={{ alpha: true, antialias: false, powerPreference: 'low-power' }}>
    <ambientLight intensity={1.15} />
    <directionalLight position={[3, 4, 5]} intensity={2.25} color="#ead9ff" />
    <pointLight position={[-3, 1, 2]} intensity={10} distance={8} color="#a34dd0" />
    <pointLight position={[3, -1, -2]} intensity={8} distance={7} color="#43d2cb" />
    <SceneContent kind={kind} />
    <ContactShadows position={[0, -1.3, 0]} opacity={.26} scale={5} blur={2.8} far={3} />
  </Canvas>
}
