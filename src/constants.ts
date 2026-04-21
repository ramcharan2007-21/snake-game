/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Track } from './types';

export const TRACKS: Track[] = [
  {
    id: '1',
    title: 'Neon Nights',
    artist: 'AI Synthwave',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3', // Placeholder audio
    cover: 'https://picsum.photos/seed/synth1/400/400',
    duration: '6:12'
  },
  {
    id: '2',
    title: 'Cyber Pulse',
    artist: 'Digital Echo',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3', // Placeholder audio
    cover: 'https://picsum.photos/seed/synth2/400/400',
    duration: '7:05'
  },
  {
    id: '3',
    title: 'Electric Dream',
    artist: 'Glitch Horizon',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3', // Placeholder audio
    cover: 'https://picsum.photos/seed/synth3/400/400',
    duration: '5:45'
  }
];

export const GRID_SIZE = 20;
export const INITIAL_SNAKE = [
  { x: 10, y: 10 },
  { x: 10, y: 11 },
  { x: 10, y: 12 }
];
export const INITIAL_DIRECTION = 'UP';
export const GAME_SPEED = 100; // ms per tick

export const COLORS = {
  bg: '#050505',
  neonPink: '#FF007F',
  neonCyan: '#00F3FF',
  neonYellow: '#FFFF00',
  neonGreen: '#39FF14',
  text: '#FFFFFF',
  muted: '#8E9299'
};
