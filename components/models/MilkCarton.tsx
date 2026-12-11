import { RoundedBox } from '@react-three/drei'

export default function MilkCarton() {
  return <group>
    <RoundedBox args={[.48, .72, .4]} radius={.045} smoothness={2} position={[0, 0, 0]} castShadow><meshStandardMaterial color="#ebe1f2" roughness={.56} /></RoundedBox>
    <mesh position={[0, .39, 0]} rotation={[0, 0, Math.PI / 4]} castShadow><coneGeometry args={[.19, .22, 4]} /><meshStandardMaterial color="#a96bc9" roughness={.48} /></mesh>
    <RoundedBox args={[.36, .19, .018]} radius={.025} smoothness={2} position={[0, -.04, .205]}><meshStandardMaterial color="#8f58b1" roughness={.5} /></RoundedBox>
    <mesh position={[0, -.04, .218]}><circleGeometry args={[.055, 20]} /><meshBasicMaterial color="#d6fffb" /></mesh>
  </group>
}
