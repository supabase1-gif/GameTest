export type TextureType = 'dirt' | 'grass' | 'glass' | 'wood' | 'log';

export interface Cube {
  key: string;
  pos: [number, number, number];
  texture: TextureType;
}

export interface ChatMessage {
  sender: 'Aylan' | 'Aimane' | 'Anir' | 'System';
  text: string;
}