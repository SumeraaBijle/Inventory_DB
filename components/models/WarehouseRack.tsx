import { RoundedBox } from '@react-three/drei'
import Carton from './Carton'

export default function WarehouseRack() {
  const posts: [number, number, number][] = [[-.78, 0, -.22], [.78, 0, -.22], [-.78, 0, .22], [.78, 0, .22]]
  return <group>
    {posts.map((position, index) => <mesh key={index} position={position} castShadow><boxGeometry args={[.075, 2.05, .075]} /><meshStandardMaterial color="#704c91" metalness={.18} roughness={.46} /></mesh>)}
    {[-.68, 0, .68].map((y, i) => <group key={y}>
      <RoundedBox args={[1.72, .085, .57]} radius={.025} smoothness={2} position={[0, y, 0]} castShadow><meshStandardMaterial color="#986bbb" roughness={.55} /></RoundedBox>
      <Carton position={[-.42, y + .36, 0]} scale={.76 + (i % 2) * .08} />
      {i !== 1 && <Carton position={[.4, y + .36, 0]} scale={.72} />}
    </group>)}
  </group>
}
