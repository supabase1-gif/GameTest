import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Html } from '@react-three/drei';
import * as THREE from 'three';

interface NpcProps {
  position: [number, number, number];
  name: string;
  color: string;
  message?: string;
}

export const Npc: React.FC<NpcProps> = ({ position, name, color, message }) => {
  const group = useRef<THREE.Group>(null);
  
  useFrame(({ clock }) => {
    if (group.current) {
        group.current.position.y = position[1] + Math.sin(clock.getElapsedTime() * 2) * 0.05;
        group.current.rotation.y = Math.sin(clock.getElapsedTime() * 0.5) * 0.2;
    }
  });

  return (
    <group ref={group} position={position}>
        {/* Body */}
      <mesh position={[0, 0.75, 0]}>
        <boxGeometry args={[0.6, 0.9, 0.4]} />
        <meshStandardMaterial color={color} />
      </mesh>
       {/* Head */}
      <mesh position={[0, 1.45, 0]}>
        <boxGeometry args={[0.5, 0.5, 0.5]} />
        <meshStandardMaterial color="#eec" />
      </mesh>
      {/* Label */}
      <Html position={[0, 2.3, 0]} center distanceFactor={10}>
        <div className="flex flex-col items-center pointer-events-none">
             {message && (
                <div className="bg-white text-black px-3 py-1.5 rounded-lg mb-2 text-lg font-bold whitespace-nowrap border-4 border-black shadow-xl animate-bounce relative max-w-[200px] text-center leading-tight">
                   {message}
                   <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 w-0 h-0 border-l-[8px] border-l-transparent border-r-[8px] border-r-transparent border-t-[8px] border-t-black"></div>
                </div>
             )}
            <div className="bg-black/70 text-white px-3 py-0.5 rounded border-2 border-gray-600 text-sm font-bold backdrop-blur-sm text-shadow">
                {name}
            </div>
        </div>
      </Html>
    </group>
  );
};