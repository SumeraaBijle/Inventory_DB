import { RoundedBox } from '@react-three/drei'

export default function SupplierCard() {
  return <group>
    <RoundedBox args={[.74, .82, .08]} radius={.08} smoothness={3} castShadow><meshStandardMaterial color="#30283d" roughness={.38} /></RoundedBox>
    <mesh position={[0, .18, .052]}><circleGeometry args={[.14, 24]} /><meshStandardMaterial color="#c486e7" roughness={.42} /></mesh>
    <mesh position={[0, .2, .07]}><circleGeometry args={[.065, 20]} /><meshStandardMaterial color="#f0e4f7" roughness={.5} /></mesh>
    {[-.13, .06].map(y => <mesh key={y} position={[0, y, .055]}><boxGeometry args={[.4, .025, .012]} /><meshStandardMaterial color="#a993bc" roughness={.5} /></mesh>)}
    <mesh position={[0, -.25, .055]}><boxGeometry args={[.28, .025, .012]} /><meshStandardMaterial color="#64dac7" emissive="#38bba9" emissiveIntensity={.3} /></mesh>
  </group>
}
