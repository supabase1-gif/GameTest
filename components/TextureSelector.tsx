import React, { useEffect } from 'react';
import { useStore } from '../store';
import { TextureType } from '../types';

const images: Record<TextureType, string> = {
  dirt: 'https://raw.githubusercontent.com/pmndrs/react-three-fiber/master/examples/src/assets/minecraft/dirt.jpg',
  grass: 'https://raw.githubusercontent.com/pmndrs/react-three-fiber/master/examples/src/assets/minecraft/grass.jpg',
  glass: 'https://raw.githubusercontent.com/pmndrs/react-three-fiber/master/examples/src/assets/minecraft/glass.png',
  wood: 'https://raw.githubusercontent.com/pmndrs/react-three-fiber/master/examples/src/assets/minecraft/wood.png',
  log: 'https://raw.githubusercontent.com/pmndrs/react-three-fiber/master/examples/src/assets/minecraft/log.jpg',
};

export const TextureSelector: React.FC = () => {
  const { texture, setTexture } = useStore();

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const pressedTexture = Object.keys(images)[parseInt(e.key) - 1] as TextureType;
      if (pressedTexture) {
        setTexture(pressedTexture);
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [setTexture]);

  return (
    <div className="fixed bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-1 bg-gray-900/80 p-1.5 rounded-md border-2 border-gray-600 shadow-2xl z-40">
      {Object.entries(images).map(([k, src], index) => {
        const isActive = texture === k;
        return (
          <div
            key={k}
            className={`relative w-12 h-12 transition-transform cursor-pointer group ${
              isActive ? 'scale-110 z-10' : 'opacity-80 hover:opacity-100 hover:scale-105'
            }`}
            onClick={() => setTexture(k as TextureType)}
          >
            {/* Selection Border */}
            <div className={`absolute inset-0 border-4 pointer-events-none ${
                isActive ? 'border-white shadow-lg' : 'border-gray-700 group-hover:border-gray-500'
            }`} />
            
            {/* Texture Image */}
            <img src={src} alt={k} className="w-full h-full object-cover pixelated bg-gray-800" />
            
            {/* Hotkey Number */}
            <span className="absolute top-0.5 right-1 text-[10px] leading-none text-white text-shadow pointer-events-none">
              {index + 1}
            </span>
            
            {/* Label Tooltip */}
            {isActive && (
                <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-black/80 text-white text-xs px-2 py-1 rounded border border-gray-600 text-shadow whitespace-nowrap">
                    {k.toUpperCase()}
                </div>
            )}
          </div>
        );
      })}
    </div>
  );
};