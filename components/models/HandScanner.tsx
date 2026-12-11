import { RoundedBox } from '@react-three/drei'

export default function HandScanner() {
  return <group rotation={[0, 0, -.22]}>
    <RoundedBox args={[.7, .31, .3]} radius={.1} smoothness={3} position={[0, .22, 0]} castShadow><meshStandardMaterial color="#312a40" roughness={.32} metalness={.14} /></RoundedBox>
    <RoundedBox args={[.27, .58, .25]} radius={.07} smoothness={3} position={[.12, -.16, 0]} rotation={[0, 0, -.18]} castShadow><meshStandardMaterial color="#57416f" roughness={.38} /></RoundedBox>
    <RoundedBox args={[.36, .1, .24]} radius={.04} smoothness={2} position={[-.18, .44, 0]} castShadow><meshStandardMaterial color="#b889eb" emissive="#7f42b7" emissiveIntensity={.5} roughness={.24} /></RoundedBox>
    <mesh position={[-.2, .44, .17]} rotation={[0, 0, Math.PI / 2]}><boxGeometry args={[.26, .008, .008]} /><meshBasicMaterial color="#70f2e1" /></mesh>
  </group>
}
