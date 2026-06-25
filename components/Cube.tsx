import React, { useState } from 'react';
import { useBox } from '@react-three/cannon';
import { useStore } from '../store';
import { TextureType } from '../types';
import * as THREE from 'three';

interface CubeProps {
  position: [number, number, number];
  texture: TextureType;
}

// Simple color mapping as fallback if textures fail or for style
const colors: Record<TextureType, string> = {
  dirt: '#5d4037',
  grass: '#388e3c',
  glass: '#90caf9',
  wood: '#8d6e63',
  log: '#4e342e',
};

export const Cube: React.FC<CubeProps> = ({ position, texture }) => {
  const [isHovered, setIsHovered] = useState(false);
  const { addCube, removeCube } = useStore();

  const [ref] = useBox(() => ({
    type: 'Static',
    position,
  }));

  const color = colors[texture];

  return (
    <mesh
      ref={ref as any}
      onPointerMove={(e) => {
        e.stopPropagation();
        setIsHovered(true);
      }}
      onPointerOut={(e) => {
        e.stopPropagation();
        setIsHovered(false);
      }}
      onClick={(e) => {
        e.stopPropagation();
        // @ts-ignore
        const clickedFace = Math.floor(e.faceIndex / 2);
        const { x, y, z } = ref.current!.position;

        if (e.altKey) {
          removeCube(x, y, z);
          return;
        }

        if (clickedFace === 0) addCube(x + 1, y, z);
        else if (clickedFace === 1) addCube(x - 1, y, z);
        else if (clickedFace === 2) addCube(x, y + 1, z);
        else if (clickedFace === 3) addCube(x, y - 1, z);
        else if (clickedFace === 4) addCube(x, y, z + 1);
        else if (clickedFace === 5) addCube(x, y, z - 1);
      }}
    >
      <boxGeometry />
      <meshStandardMaterial
        color={isHovered ? '#ff9' : color}
        opacity={texture === 'glass' ? 0.6 : 1}
        transparent={texture === 'glass'}
        roughness={0.8}
      />
      {isHovered && (
        <lineSegments>
          <edgesGeometry args={[new THREE.BoxGeometry(1, 1, 1)]} />
          <lineBasicMaterial color="black" linewidth={2} />
        </lineSegments>
      )}
    </mesh>
  );
};