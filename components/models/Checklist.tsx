import { RoundedBox } from '@react-three/drei'

export default function Checklist() {
  return <group>
    <RoundedBox args={[.7, .88, .08]} radius={.06} smoothness={3} castShadow><meshStandardMaterial color="#e4d9ee" roughness={.58} /></RoundedBox>
    <RoundedBox args={[.3, .12, .11]} radius={.04} smoothness={3} position={[0, .42, 0]}><meshStandardMaterial color="#9765bb" roughness={.4} /></RoundedBox>
    {[-.2, -.02, .16].map(y => <group key={y} position={[-.17, y, .052]}><mesh><boxGeometry args={[.1, .1, .015]} /><meshStandardMaterial color="#a96bca" roughness={.42} /></mesh><mesh position={[.24, 0, 0]}><boxGeometry args={[.28, .025, .012]} /><meshStandardMaterial color="#806a91" roughness={.65} /></mesh></group>)}
  </group>
}
