import { RoundedBox } from '@react-three/drei'

export default function ExpiryCalendar() {
  return <group>
    <RoundedBox args={[.9, .76, .12]} radius={.08} smoothness={3} castShadow><meshStandardMaterial color="#342b44" roughness={.4} /></RoundedBox>
    <RoundedBox args={[.78, .57, .025]} radius={.035} smoothness={2} position={[0, -.04, .075]}><meshStandardMaterial color="#d9c1ef" roughness={.5} /></RoundedBox>
    <mesh position={[0, .18, .095]}><boxGeometry args={[.78, .17, .018]} /><meshStandardMaterial color="#9b63c5" roughness={.45} /></mesh>
    {[-.24, 0, .24].map(x => <mesh key={x} position={[x, .18, .12]}><torusGeometry args={[.035, .009, 6, 12]} /><meshStandardMaterial color="#c9b1e3" metalness={.25} roughness={.35} /></mesh>)}
    <mesh position={[.18, -.1, .11]}><circleGeometry args={[.105, 24]} /><meshStandardMaterial color="#bc69de" emissive="#a13bd0" emissiveIntensity={.65} /></mesh>
  </group>
}
