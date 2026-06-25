import { create } from 'zustand';
import { nanoid } from 'nanoid';
import { Cube, TextureType, ChatMessage } from './types';

interface GameState {
  texture: TextureType;
  cubes: Cube[];
  chat: ChatMessage[];
  addCube: (x: number, y: number, z: number) => void;
  removeCube: (x: number, y: number, z: number) => void;
  setTexture: (texture: TextureType) => void;
  addMessage: (msg: ChatMessage) => void;
  saveWorld: () => void;
  resetWorld: () => void;
}

const getLocalStorage = (key: string) => JSON.parse(window.localStorage.getItem(key) || 'null');
const setLocalStorage = (key: string, value: any) => window.localStorage.setItem(key, JSON.stringify(value));

export const useStore = create<GameState>((set) => ({
  texture: 'dirt',
  cubes: getLocalStorage('aylancraft_cubes') || [
    { key: nanoid(), pos: [1, 0, 1], texture: 'wood' },
    { key: nanoid(), pos: [2, 0, 1], texture: 'wood' },
    { key: nanoid(), pos: [1, 1, 1], texture: 'grass' },
  ],
  chat: [{ sender: 'System', text: 'Welcome to AylanCraft! Press T to chat.' }],
  
  addCube: (x, y, z) => set((state) => ({
    cubes: [...state.cubes, { key: nanoid(), pos: [x, y, z], texture: state.texture }]
  })),
  
  removeCube: (x, y, z) => set((state) => ({
    cubes: state.cubes.filter(cube => {
      const [cx, cy, cz] = cube.pos;
      return cx !== x || cy !== y || cz !== z;
    })
  })),
  
  setTexture: (texture) => set(() => ({ texture })),
  
  addMessage: (msg) => set((state) => ({ chat: [...state.chat, msg] })),
  
  saveWorld: () => set((state) => {
    setLocalStorage('aylancraft_cubes', state.cubes);
    return state;
  }),
  
  resetWorld: () => set(() => ({ cubes: [] })),
}));