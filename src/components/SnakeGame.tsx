/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useRef, useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Play, Pause, Square, ChevronUp, ChevronDown, ChevronLeft, ChevronRight, RotateCcw } from 'lucide-react';
import { Point, Direction } from '../types';
import { GRID_SIZE, INITIAL_SNAKE, INITIAL_DIRECTION, GAME_SPEED, COLORS } from '../constants';

interface SnakeGameProps {
  onScoreChange: (score: number) => void;
}

export const SnakeGame: React.FC<SnakeGameProps> = ({ onScoreChange }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [snake, setSnake] = useState<Point[]>(INITIAL_SNAKE);
  const [direction, setDirection] = useState<Direction>(INITIAL_DIRECTION);
  const [food, setFood] = useState<Point>({ x: 5, y: 5 });
  const [isGameOver, setIsGameOver] = useState(false);
  const [isPaused, setIsPaused] = useState(true);
  const [score, setScore] = useState(0);

  const requestRef = useRef<number>();
  const lastUpdateTimeRef = useRef<number>(0);

  // Input Handling
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      switch (e.key) {
        case 'ArrowUp':
          if (direction !== 'DOWN') setDirection('UP');
          break;
        case 'ArrowDown':
          if (direction !== 'UP') setDirection('DOWN');
          break;
        case 'ArrowLeft':
          if (direction !== 'RIGHT') setDirection('LEFT');
          break;
        case 'ArrowRight':
          if (direction !== 'LEFT') setDirection('RIGHT');
          break;
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [direction]);

  const moveSnake = () => {
    if (isGameOver || isPaused) return;

    const head = { ...snake[0] };
    switch (direction) {
      case 'UP': head.y -= 1; break;
      case 'DOWN': head.y += 1; break;
      case 'LEFT': head.x -= 1; break;
      case 'RIGHT': head.x += 1; break;
    }

    // Check collisions
    if (
      head.x < 0 || head.x >= GRID_SIZE ||
      head.y < 0 || head.y >= GRID_SIZE ||
      snake.some(segment => segment.x === head.x && segment.y === head.y)
    ) {
      setIsGameOver(true);
      return;
    }

    const newSnake = [head, ...snake];

    // Check food
    if (head.x === food.x && head.y === food.y) {
      setScore(s => {
        const newScore = s + 10;
        onScoreChange(newScore);
        return newScore;
      });
      generateFood(newSnake);
    } else {
      newSnake.pop();
    }

    setSnake(newSnake);
  };

  const generateFood = (currentSnake: Point[]) => {
    let newFood: Point;
    do {
      newFood = {
        x: Math.floor(Math.random() * GRID_SIZE),
        y: Math.floor(Math.random() * GRID_SIZE)
      };
    } while (currentSnake.some(s => s.x === newFood.x && s.y === newFood.y));
    setFood(newFood);
  };

  // Game Loop
  useEffect(() => {
    const animate = (time: number) => {
      if (time - lastUpdateTimeRef.current >= GAME_SPEED) {
        moveSnake();
        lastUpdateTimeRef.current = time;
      }
      requestRef.current = requestAnimationFrame(animate);
    };
    requestRef.current = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(requestRef.current!);
  }, [snake, direction, isPaused, isGameOver]);

  // Render
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const cellSize = canvas.width / GRID_SIZE;

    // Clear with slight transparency to let CSS background show if needed, 
    // but here we render grid on canvas for better control.
    ctx.fillStyle = COLORS.bg;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Draw grid points (Bento style)
    ctx.fillStyle = 'rgba(255, 255, 255, 0.05)';
    for (let x = 0; x < GRID_SIZE; x++) {
      for (let y = 0; y < GRID_SIZE; y++) {
        ctx.beginPath();
        ctx.arc(x * cellSize + cellSize / 2, y * cellSize + cellSize / 2, 1, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // Draw snake
    snake.forEach((segment, index) => {
      ctx.fillStyle = index === 0 ? COLORS.neonGreen : COLORS.neonGreen + '80';
      ctx.shadowBlur = index === 0 ? 15 : 0;
      ctx.shadowColor = COLORS.neonGreen;
      
      const x = segment.x * cellSize;
      const y = segment.y * cellSize;
      
      ctx.fillRect(x + 1, y + 1, cellSize - 2, cellSize - 2);
      
      // Eye for head
      if (index === 0) {
        ctx.fillStyle = 'black';
        ctx.beginPath();
        ctx.arc(x + cellSize/3, y + cellSize/3, 1, 0, Math.PI * 2);
        ctx.fill();
      }
    });

    // Draw food
    ctx.fillStyle = COLORS.neonPink;
    ctx.shadowBlur = 20;
    ctx.shadowColor = COLORS.neonPink;
    ctx.beginPath();
    ctx.arc(
      food.x * cellSize + cellSize / 2,
      food.y * cellSize + cellSize / 2,
      cellSize / 2.5,
      0,
      Math.PI * 2
    );
    ctx.fill();

    // Reset shadow
    ctx.shadowBlur = 0;
  }, [snake, food]);

  const resetGame = () => {
    setSnake(INITIAL_SNAKE);
    setDirection(INITIAL_DIRECTION);
    setScore(0);
    onScoreChange(0);
    setIsGameOver(false);
    setIsPaused(false);
    generateFood(INITIAL_SNAKE);
  };

  return (
    <div className="relative w-full h-full flex flex-col items-center justify-center">
      <div className="relative w-full aspect-square max-w-[500px] border border-white/5 rounded-xl overflow-hidden">
        <canvas
          ref={canvasRef}
          width={500}
          height={500}
          className="w-full h-full block cursor-none"
        />

        <AnimatePresence>
          {(isPaused || isGameOver) && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black/80 backdrop-blur-sm flex flex-col items-center justify-center p-8 text-center z-30"
            >
              {isGameOver ? (
                <div className="space-y-6">
                  <h2 className="text-4xl font-black text-[#FF007F] italic tracking-tighter uppercase">
                    Critical Error
                  </h2>
                  <p className="text-lg text-white font-mono tracking-widest uppercase opacity-60">
                    System Failure // Score: {score}
                  </p>
                  <button
                    onClick={resetGame}
                    className="flex items-center gap-3 px-8 py-3 bg-[#39FF14] text-black font-bold rounded-full hover:shadow-[0_0_20px_rgba(57,255,20,0.5)] transition-all hover:scale-105"
                  >
                    <RotateCcw size={18} />
                    REINITIALIZE
                  </button>
                </div>
              ) : (
                <div className="space-y-6">
                  <h2 className="text-4xl font-black text-[#00F3FF] italic tracking-tighter uppercase">
                    Standby Mode
                  </h2>
                  <button
                    onClick={() => setIsPaused(false)}
                    className="flex items-center gap-3 px-8 py-3 bg-[#00F3FF] text-black font-bold rounded-full hover:shadow-[0_0_20px_rgba(0,243,255,0.5)] transition-all hover:scale-105"
                  >
                    <Play size={18} fill="black" />
                    RESUME_SESSION
                  </button>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Control Display */}
      <div className="absolute bottom-4 left-4 right-4 flex justify-between items-center z-10 pointer-events-none">
        <div className="text-[10px] text-zinc-600 font-mono flex gap-4 uppercase">
          <span>X: {snake[0].x}</span>
          <span>Y: {snake[0].y}</span>
        </div>
        <div className="text-[10px] text-zinc-600 font-mono uppercase">
          Status: {isPaused ? 'Paused' : 'Active'}
        </div>
      </div>
    </div>
  );
};
