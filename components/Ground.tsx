import React from 'react';
import { usePlane } from '@react-three/cannon';
import { useStore } from '../store';

export const Ground: React.FC = () => {
  const [ref] = usePlane(() => ({
    rotation: [-Math.PI / 2, 0, 0],
    position: [0, -0.5, 0],
  }));

  const { addCube } = useStore();

  return (
    <mesh
      ref={ref as any}
      onClick={(e) => {
        e.stopPropagation();
        // Only add if clicking on top face logic is tricky on plane, 
        // so we just map point to grid.
        // Adjust for plane Y usually being 0 or -0.5
        addCube(Math.round(e.point.x), 0, Math.round(e.point.z));
      }}
    >
      <planeGeometry args={[100, 100]} />
      <meshStandardMaterial color="#333" />
      <gridHelper args={[100, 100, 0xffffff, 0x555555]} position={[0, 0.01, 0]} />
    </mesh>
  );
};