/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion } from 'motion/react';
import { MusicPlayer } from './components/MusicPlayer';
import { SnakeGame } from './components/SnakeGame';
import { Music, Gamepad2, Trophy, Zap } from 'lucide-react';

export default function App() {
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(() => {
    const saved = localStorage.getItem('neon-snake-highscore');
    return saved ? parseInt(saved, 10) : 0;
  });

  const handleScoreChange = (newScore: number) => {
    setScore(newScore);
    if (newScore > highScore) {
      setHighScore(newScore);
      localStorage.setItem('neon-snake-highscore', newScore.toString());
    }
  };

  return (
    <div className="min-h-screen bg-[#050505] text-white font-sans selection:bg-cyan-500 selection:text-black overflow-hidden flex items-center justify-center p-4">
      {/* Background Glows */}
      <div className="fixed inset-0 pointer-events-none opacity-50">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-pink-600/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-cyan-600/10 rounded-full blur-[120px]" />
      </div>

      <div className="w-full max-w-[1280px] h-full max-h-[900px] grid grid-cols-12 grid-rows-6 gap-4 relative z-10">
        {/* Row 1: Header - Bento Item 1 */}
        <header className="col-span-12 row-span-1 glass neon-border-cyan rounded-2xl flex items-center justify-between px-8">
          <div className="flex items-center gap-3">
            <div className="w-3 h-3 rounded-full bg-[#00F3FF] shadow-[0_0_10px_#00F3FF]"></div>
            <h1 className="text-xl font-extrabold tracking-tighter uppercase text-[#00F3FF] italic">NEON.PULSE // SNAKE.OS</h1>
          </div>
          
          <div className="flex gap-12 font-mono">
            <div className="flex flex-col items-end">
              <span className="text-[10px] text-gray-500 uppercase tracking-widest leading-none mb-1">Current Score</span>
              <span className="text-2xl text-[#39FF14] leading-none font-bold">{score.toString().padStart(4, '0')}</span>
            </div>
            <div className="flex flex-col items-end">
              <span className="text-[10px] text-gray-500 uppercase tracking-widest leading-none mb-1">High Score</span>
              <span className="text-2xl text-[#FF007F] leading-none font-bold">{highScore.toString().padStart(4, '0')}</span>
            </div>
          </div>
        </header>

        {/* Music Player Main Card - Bento Item 2 */}
        <div className="col-span-3 row-span-3 glass neon-border-pink rounded-2xl overflow-hidden">
          <MusicPlayer />
        </div>

        {/* Simulation Chamber (Snake) - Bento Item 3 (Main Area) */}
        <section className="col-span-6 row-span-5 glass neon-border-green rounded-2xl relative overflow-hidden flex items-center justify-center p-4">
          <div className="w-full h-full relative">
             <div className="absolute top-0 right-0 p-2 text-[10px] text-zinc-500 font-mono tracking-widest z-20">SYSTEM_STABLE: OK</div>
             <SnakeGame onScoreChange={handleScoreChange} />
          </div>
        </section>

        {/* Playlist/Achievements Panel - Bento Item 4 */}
        <aside className="col-span-3 row-span-5 glass neon-border-cyan rounded-2xl p-6 flex flex-col gap-6 overflow-y-auto custom-scrollbar">
          <div className="space-y-4">
             <h3 className="text-[10px] text-cyan-400 font-bold uppercase tracking-widest">Achievements // Progress</h3>
             <div className="space-y-3">
                {[
                  { name: 'Cold Start', desc: 'Score 100 points', done: score >= 100, color: 'text-cyan-400' },
                  { name: 'Neon God', desc: 'Score 1000 points', done: score >= 1000, color: 'text-pink-400' },
                  { name: 'Vibe Master', desc: 'Change track while playing', done: true, color: 'text-yellow-400' },
                ].map(ach => (
                  <div key={ach.name} className={`p-3 rounded-xl border transition-all ${ach.done ? 'bg-white/5 border-white/10' : 'bg-transparent border-white/5 opacity-30 hover:opacity-100'}`}>
                    <div className="flex items-center justify-between mb-1">
                      <span className={`text-xs font-bold ${ach.color}`}>{ach.name}</span>
                      {ach.done && <Zap size={10} className={ach.color} fill="currentColor" />}
                    </div>
                    <p className="text-[10px] text-zinc-500 leading-tight">{ach.desc}</p>
                  </div>
                ))}
             </div>
          </div>

          <div className="mt-auto pt-6 border-t border-white/5">
             <h3 className="text-[10px] text-zinc-500 font-bold uppercase tracking-widest mb-4">System Telemetry</h3>
             <div className="space-y-2">
                <div className="flex justify-between items-center text-[10px] font-mono">
                   <span className="text-zinc-500">Latency</span>
                   <span className="text-cyan-400">12ms</span>
                </div>
                <div className="flex justify-between items-center text-[10px] font-mono">
                   <span className="text-zinc-500">CPU_Load</span>
                   <span className="text-pink-400">0.02%</span>
                </div>
                <div className="w-full bg-white/5 h-1 rounded-full overflow-hidden">
                   <div className="w-2/3 h-full bg-cyan-400/50" />
                </div>
             </div>
          </div>
        </aside>

        {/* Visualizer/Info - Bento Item 5 */}
        <div className="col-span-3 row-span-2 glass neon-border-green rounded-2xl p-5 flex flex-col justify-center items-center text-center gap-2">
          <div className="flex gap-1 items-end h-8"> 
             {[4, 8, 5, 7, 2, 6, 4].map((h, i) => (
                <motion.div 
                  key={i}
                  animate={{ height: [h*4, h*2, h*4] }}
                  transition={{ duration: 1.5, repeat: Infinity, delay: i * 0.1 }}
                  className="w-1 bg-[#39FF14] rounded-full shadow-[0_0_10px_#39FF14]" 
                />
             ))}
          </div>
          <p className="text-[10px] uppercase tracking-widest text-[#39FF14] font-bold">Audio Visualizer Active</p>
          <div className="flex items-center gap-2 mt-1 opacity-50">
             <div className="w-1.5 h-1.5 rounded-full bg-[#39FF14] animate-ping"></div>
             <span className="text-[9px] font-mono">ENCRYPTED_DATA_STREAM</span>
          </div>
        </div>
      </div>
    </div>
  );
}
