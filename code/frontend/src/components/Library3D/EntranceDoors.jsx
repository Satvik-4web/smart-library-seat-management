import React, {useRef} from 'react';
import {useFrame, useThree} from '@react-three/fiber';

function Bar({at, size, color='#b8b7ae'}) {
  return <mesh position={at}><boxGeometry args={size}/><meshStandardMaterial color={color} metalness={0.3} roughness={0.42}/></mesh>;
}

function Door({side, hinge}) {
  const x = -side * 0.46;
  return <group ref={hinge} position={[side * 0.92,0,0]}>
    <mesh position={[x,1.19,0]}><boxGeometry args={[0.86,2.28,0.026]}/><meshStandardMaterial color="#a5d5cf" transparent opacity={0.22} depthWrite={false}/></mesh>
    {[0,x*2].map(p => <Bar key={p} at={[p,1.19,0]} size={[0.055,2.38,0.066]}/>)}
    {[0.04,1,2.34].map(y => <Bar key={y} at={[x,y,0]} size={[0.92,0.05,0.07]}/>)}
    <Bar at={[x*1.77,1.04,0.075]} size={[0.21,0.036,0.09]}/>
  </group>;
}

export default function EntranceDoors() {
  const left=useRef(), right=useRef();
  const camera=useThree(state=>state.camera);
  useFrame((_,dt)=>{
    const distance=Math.hypot(camera.position.x+2.8,camera.position.z-9.35);
    const angle=distance<4.2 ? 1.52 : 0;
    const blend=1-Math.exp(-7*dt);
    left.current.rotation.y+=(angle-left.current.rotation.y)*blend;
    right.current.rotation.y+=(-angle-right.current.rotation.y)*blend;
  });
  return <group position={[-2.8,0,9.35]}>
    <Bar at={[0,-0.095,1.65]} size={[3.5,0.18,4.8]} color="#aaa397"/>
    <Bar at={[0,2.44,0]} size={[3.6,0.15,0.18]}/>
    <Door side={-1} hinge={left}/><Door side={1} hinge={right}/>
    {[-1,1].map(side=><group key={side}>
      <Bar at={[side*1.7,1.2,0]} size={[0.08,2.4,0.12]}/>
      <mesh position={[side*1.31,1.2,0]}><boxGeometry args={[0.74,2.36,0.04]}/><meshStandardMaterial transparent opacity={0.26} color="#a5d5cf" depthWrite={false}/></mesh>
      <Bar at={[side*0.79,0.88,-1.75]} size={[0.034,0.095,2.35]} color="#ad2434"/>
      {[-0.63,-2.87].map(z=><group key={z} position={[side*0.79,0,z]}>
        <Bar at={[0,0.45,0]} size={[0.044,0.9,0.044]}/>
        <mesh position={[0,0.033,0]}><cylinderGeometry args={[0.14,0.18,0.066,20]}/><meshStandardMaterial color="#888e8e"/></mesh>
      </group>)}
    </group>)}
  </group>;
}
