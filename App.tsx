import React from 'react';
import { Canvas } from '@react-three/fiber';
import { Sky, PointerLockControls, Stars } from '@react-three/drei';
import { Physics } from '@react-three/cannon';
import { useStore } from './store';
import { Player } from './components/Player';
import { Ground } from './components/Ground';
import { Cube } from './components/Cube';
import { TextureSelector } from './components/TextureSelector';
import { Npc } from './components/Npc';
import { Chat } from './components/Chat';

export default function App() {
  const { cubes, chat } = useStore();

  const lastAimaneMsg = chat.slice().reverse().find(c => c.sender === 'Aimane')?.text;
  const lastAnirMsg = chat.slice().reverse().find(c => c.sender === 'Anir')?.text;

  return (
    <>
      {/* === HUD LAYER === */}
      
      {/* Crosshair */}
      <div className="crosshair-container">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M11 2H13V11H22V13H13V22H11V13H2V11H11V2Z" fill="white" stroke="black" strokeWidth="1" fillOpacity="0.8"/>
        </svg>
      </div>

      {/* Top Left: Branding & Hints */}
      <div className="fixed top-4 left-4 text-white z-10">
        <h1 className="text-4xl font-bold text-shadow tracking-tight mb-2 text-green-400">
          AYLAN<span className="text-white">CRAFT</span>
        </h1>
        <div className="bg-black/50 p-3 rounded border-l-4 border-green-500 backdrop-blur-sm text-gray-200 text-sm space-y-1 max-w-[250px]">
          <div className="flex justify-between"><span>Movement</span> <span className="text-white font-bold">WASD + Space</span></div>
          <div className="flex justify-between"><span>Place Block</span> <span className="text-white font-bold">Click</span></div>
          <div className="flex justify-between"><span>Break Block</span> <span className="text-white font-bold">Alt + Click</span></div>
          <div className="flex justify-between"><span>Select</span> <span className="text-white font-bold">1 - 5</span></div>
        </div>
      </div>

      {/* Top Right: Player List (Requested "Three Players") */}
      <div className="fixed top-4 right-4 z-10">
        <div className="bg-black/60 p-3 rounded-lg border-2 border-gray-700 backdrop-blur-sm w-48">
            <div className="text-yellow-400 text-center font-bold border-b border-gray-600 pb-1 mb-2 text-shadow">
                ONLINE PLAYERS (3)
            </div>
            <div className="space-y-1 text-sm">
                <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
                    <span className="text-green-400 font-bold">Aylan</span> 
                    <span className="text-gray-500 text-xs">(You)</span>
                </div>
                <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-orange-500"></div>
                    <span className="text-orange-400 font-bold">Aimane</span>
                </div>
                <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-blue-500"></div>
                    <span className="text-blue-400 font-bold">Anir</span>
                </div>
            </div>
        </div>
      </div>

      {/* === GAME LAYER === */}
      <Chat />
      <TextureSelector />

      <Canvas shadows camera={{ fov: 60 }}>
        <Sky sunPosition={[100, 20, 100]} />
        <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />
        <ambientLight intensity={0.5} />
        <pointLight position={[100, 100, 100]} intensity={1} castShadow />
        
        <Physics gravity={[0, -15, 0]}> {/* Increased gravity slightly for snappier jumps */}
          <Player />
          <Ground />
          
          {cubes.map((cube) => (
            <Cube key={cube.key} position={cube.pos} texture={cube.texture} />
          ))}
          
          <Npc 
            position={[3, 0, 5]} 
            name="Aimane" 
            color="#ff7043" 
            message={lastAimaneMsg}
          />

          <Npc 
            position={[-3, 0, 5]} 
            name="Anir" 
            color="#42a5f5" 
            message={lastAnirMsg}
          />

        </Physics>
        
        <PointerLockControls />
      </Canvas>
    </>
  );
}