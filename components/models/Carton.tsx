import { RoundedBox } from '@react-three/drei'

export default function Carton({ position = [0, 0, 0], scale = 1, open = false }: { position?: [number, number, number]; scale?: number; open?: boolean }) {
  return <group position={position} scale={scale}>
    <RoundedBox args={[.72, .62, .62]} radius={.055} smoothness={2} castShadow receiveShadow>
      <meshStandardMaterial color="#9a70c2" roughness={.72} />
    </RoundedBox>
    <mesh position={[0, 0, .317]} castShadow><boxGeometry args={[.12, .63, .012]} /><meshStandardMaterial color="#d1b4e9" roughness={.5} /></mesh>
    <mesh position={[0, 0, .326]}><boxGeometry args={[.035, .63, .014]} /><meshStandardMaterial color="#68448e" roughness={.65} /></mesh>
    {open && <>
      <mesh position={[0, .32, 0]} rotation={[.1, 0, -.22]}><boxGeometry args={[.36, .035, .58]} /><meshStandardMaterial color="#b18dcf" roughness={.75} /></mesh>
      <mesh position={[0, .32, 0]} rotation={[-.1, 0, .22]}><boxGeometry args={[.36, .035, .58]} /><meshStandardMaterial color="#b18dcf" roughness={.75} /></mesh>
    </>}
  </group>
}
