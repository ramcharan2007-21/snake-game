/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Play, Pause, SkipBack, SkipForward, Volume2, Music } from 'lucide-react';
import { TRACKS, COLORS } from '../constants';

export const MusicPlayer: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const audioRef = useRef<HTMLAudioElement>(null);
  
  const currentTrack = TRACKS[currentIndex];

  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.play().catch(() => setIsPlaying(false));
      } else {
        audioRef.current.pause();
      }
    }
  }, [isPlaying, currentIndex]);

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      const p = (audioRef.current.currentTime / audioRef.current.duration) * 100;
      setProgress(p);
    }
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % TRACKS.length);
    setIsPlaying(true);
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + TRACKS.length) % TRACKS.length);
    setIsPlaying(true);
  };

  return (
    <div className="h-full flex flex-col p-5">
      <audio
        ref={audioRef}
        src={currentTrack.url}
        onTimeUpdate={handleTimeUpdate}
        onEnded={handleNext}
      />

      <div className="aspect-square w-full rounded-lg bg-gradient-to-br from-[#FF007F] to-[#7000FF] flex items-center justify-center relative overflow-hidden mb-4 group">
        <div className="absolute inset-0 bg-black opacity-40 group-hover:opacity-20 transition-opacity"></div>
        <img
          src={currentTrack.cover}
          alt={currentTrack.title}
          className="absolute inset-0 w-full h-full object-cover mix-blend-overlay opacity-80"
          referrerPolicy="no-referrer"
        />
        <div className="z-10 text-6xl drop-shadow-[0_0_20px_rgba(255,0,127,0.8)]">🎧</div>
      </div>

      <div className="space-y-1 mb-2">
        <h2 className="text-lg font-bold truncate text-[#FF007F]">{currentTrack.title}</h2>
        <p className="text-[10px] text-gray-400 uppercase tracking-widest">{currentTrack.artist}</p>
      </div>

      <div className="mt-auto space-y-4">
        <div className="flex justify-between items-center px-2">
          <button onClick={handlePrev} className="text-gray-400 hover:text-white transition-colors">⏮</button>
          <button 
            onClick={() => setIsPlaying(!isPlaying)}
            className="w-12 h-12 rounded-full bg-[#FF007F] flex items-center justify-center text-black text-xl shadow-[0_0_15px_rgba(255,0,127,0.5)] hover:scale-105 active:scale-95 transition-all"
          >
            {isPlaying ? '⏸' : '▶'}
          </button>
          <button onClick={handleNext} className="text-gray-400 hover:text-white transition-colors">⏭</button>
        </div>

        <div className="w-full bg-gray-800 h-1.5 rounded-full overflow-hidden">
          <motion.div 
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            className="bg-[#FF007F] h-full shadow-[0_0_10px_#FF007F]" 
          />
        </div>
      </div>
    </div>
  );
};
