import { RoundedBox } from '@react-three/drei'

export default function DeliveryVan() {
  return <group>
    <RoundedBox args={[1.18, .48, .48]} radius={.1} smoothness={3} position={[-.24, .05, 0]} castShadow><meshStandardMaterial color="#8256a6" roughness={.42} /></RoundedBox>
    <RoundedBox args={[.48, .4, .46]} radius={.085} smoothness={3} position={[.57, .08, 0]} castShadow><meshStandardMaterial color="#b282d5" roughness={.4} /></RoundedBox>
    <mesh position={[.59, .17, .238]}><planeGeometry args={[.25, .17]} /><meshStandardMaterial color="#9debe3" roughness={.22} /></mesh>
    {[-.62, .55].map(x => <group key={x} position={[x, -.22, 0]}><mesh rotation={[Math.PI / 2, 0, 0]} castShadow><cylinderGeometry args={[.13, .13, .09, 20]} /><meshStandardMaterial color="#1a1720" roughness={.8} /></mesh><mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 0, .05]}><cylinderGeometry args={[.065, .065, .095, 16]} /><meshStandardMaterial color="#bba7cf" metalness={.45} roughness={.32} /></mesh></group>)}
  </group>
}
