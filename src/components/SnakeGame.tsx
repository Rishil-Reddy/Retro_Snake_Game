import React, { useState, useEffect, useCallback, useRef } from 'react';

const GRID_SIZE = 20;
const CELL_SIZE = 20;
const INITIAL_SPEED = 120;

type Point = { x: number; y: number };
type Direction = 'UP' | 'DOWN' | 'LEFT' | 'RIGHT';

const INITIAL_SNAKE: Point[] = [
  { x: 10, y: 10 },
  { x: 10, y: 11 },
  { x: 10, y: 12 },
];

const INITIAL_DIRECTION: Direction = 'UP';

export default function SnakeGame() {
  const [snake, setSnake] = useState<Point[]>(INITIAL_SNAKE);
  const [direction, setDirection] = useState<Direction>(INITIAL_DIRECTION);
  const [food, setFood] = useState<Point>({ x: 5, y: 5 });
  const [score, setScore] = useState(0);
  const [gameOver, setGameOver] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [hasStarted, setHasStarted] = useState(false);

  const directionRef = useRef(direction);
  directionRef.current = direction;

  const generateFood = useCallback((currentSnake: Point[]): Point => {
    let newFood: Point;
    let isOccupied = true;
    while (isOccupied) {
      newFood = {
        x: Math.floor(Math.random() * GRID_SIZE),
        y: Math.floor(Math.random() * GRID_SIZE),
      };
      isOccupied = currentSnake.some(
        (segment) => segment.x === newFood.x && segment.y === newFood.y
      );
    }
    return newFood!;
  }, []);

  const resetGame = () => {
    setSnake(INITIAL_SNAKE);
    setDirection(INITIAL_DIRECTION);
    setScore(0);
    setGameOver(false);
    setFood(generateFood(INITIAL_SNAKE));
    setHasStarted(true);
    setIsPaused(false);
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', ' '].includes(e.key)) {
        e.preventDefault();
      }

      if (e.key === ' ' && hasStarted && !gameOver) {
        setIsPaused(p => !p);
        return;
      }

      if (!hasStarted || isPaused || gameOver) return;

      switch (e.key) {
        case 'ArrowUp':
        case 'w':
        case 'W':
          if (directionRef.current !== 'DOWN') setDirection('UP');
          break;
        case 'ArrowDown':
        case 's':
        case 'S':
          if (directionRef.current !== 'UP') setDirection('DOWN');
          break;
        case 'ArrowLeft':
        case 'a':
        case 'A':
          if (directionRef.current !== 'RIGHT') setDirection('LEFT');
          break;
        case 'ArrowRight':
        case 'd':
        case 'D':
          if (directionRef.current !== 'LEFT') setDirection('RIGHT');
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [hasStarted, isPaused, gameOver]);

  useEffect(() => {
    if (!hasStarted || isPaused || gameOver) return;

    const moveSnake = () => {
      setSnake((prevSnake) => {
        const head = prevSnake[0];
        const newHead = { ...head };

        switch (directionRef.current) {
          case 'UP':
            newHead.y -= 1;
            break;
          case 'DOWN':
            newHead.y += 1;
            break;
          case 'LEFT':
            newHead.x -= 1;
            break;
          case 'RIGHT':
            newHead.x += 1;
            break;
        }

        if (
          newHead.x < 0 ||
          newHead.x >= GRID_SIZE ||
          newHead.y < 0 ||
          newHead.y >= GRID_SIZE
        ) {
          setGameOver(true);
          return prevSnake;
        }

        if (prevSnake.some((segment) => segment.x === newHead.x && segment.y === newHead.y)) {
          setGameOver(true);
          return prevSnake;
        }

        const newSnake = [newHead, ...prevSnake];

        if (newHead.x === food.x && newHead.y === food.y) {
          setScore((s) => s + 1);
          setFood(generateFood(newSnake));
        } else {
          newSnake.pop();
        }

        return newSnake;
      });
    };

    const currentSpeed = Math.max(40, INITIAL_SPEED - Math.floor(score / 5) * 10);
    const intervalId = setInterval(moveSnake, currentSpeed);

    return () => clearInterval(intervalId);
  }, [hasStarted, isPaused, gameOver, food, score, generateFood]);

  return (
    <div className="flex flex-col items-center font-vt">
      <div className="mb-4 flex items-center justify-between w-full max-w-[400px] px-4 py-2 bg-black border-4 border-[#00ffff] shadow-[4px_4px_0_#ff00ff]">
        <span className="text-[#ff00ff] text-2xl uppercase tracking-widest">DATA_FRAGMENTS</span>
        <span className="text-[#00ffff] text-3xl font-bold">
          {score.toString().padStart(4, '0')}
        </span>
      </div>

      <div className="relative bg-black border-4 border-[#ff00ff] p-1 shadow-[-4px_4px_0_#00ffff]">
        <div 
          className="relative bg-[#050505] overflow-hidden"
          style={{ 
            width: GRID_SIZE * CELL_SIZE, 
            height: GRID_SIZE * CELL_SIZE,
            backgroundImage: 'linear-gradient(#00ffff 1px, transparent 1px), linear-gradient(90deg, #00ffff 1px, transparent 1px)',
            backgroundSize: `${CELL_SIZE}px ${CELL_SIZE}px`,
            opacity: 0.8
          }}
        >
          {snake.map((segment, index) => (
            <div
              key={`${segment.x}-${segment.y}-${index}`}
              className="absolute"
              style={{
                left: segment.x * CELL_SIZE,
                top: segment.y * CELL_SIZE,
                width: CELL_SIZE,
                height: CELL_SIZE,
                backgroundColor: index === 0 ? '#ff00ff' : '#00ffff',
                border: '1px solid black',
                zIndex: index === 0 ? 10 : 1,
              }}
            />
          ))}

          <div
            className="absolute animate-pulse"
            style={{
              left: food.x * CELL_SIZE,
              top: food.y * CELL_SIZE,
              width: CELL_SIZE,
              height: CELL_SIZE,
              backgroundColor: '#fff',
              border: '2px solid #ff00ff',
            }}
          />

          {(!hasStarted || gameOver || isPaused) && (
            <div className="absolute inset-0 bg-black/90 flex flex-col items-center justify-center z-20 p-4 text-center">
              {gameOver ? (
                <>
                  <h2 className="text-4xl font-pixel text-[#ff00ff] mb-4 glitch-text" data-text="CRITICAL_FAILURE">CRITICAL_FAILURE</h2>
                  <p className="text-[#00ffff] mb-8 text-2xl">FRAGMENTS_RECOVERED: {score}</p>
                  <button 
                    onClick={resetGame}
                    className="px-6 py-2 bg-black border-4 border-[#00ffff] text-[#00ffff] text-2xl hover:bg-[#00ffff] hover:text-black transition-none uppercase"
                  >
                    [ REBOOT_SEQUENCE ]
                  </button>
                </>
              ) : !hasStarted ? (
                <>
                  <h2 className="text-3xl font-pixel text-[#00ffff] mb-8 glitch-text" data-text="AWAITING_INPUT">AWAITING_INPUT</h2>
                  <button 
                    onClick={resetGame}
                    className="px-8 py-3 bg-black border-4 border-[#ff00ff] text-[#ff00ff] text-2xl hover:bg-[#ff00ff] hover:text-black transition-none uppercase"
                  >
                    [ EXECUTE ]
                  </button>
                </>
              ) : isPaused ? (
                <>
                  <h2 className="text-3xl font-pixel text-white mb-8 glitch-text" data-text="SYSTEM_HALTED">SYSTEM_HALTED</h2>
                  <button 
                    onClick={() => setIsPaused(false)}
                    className="px-6 py-2 bg-black border-4 border-[#00ffff] text-[#00ffff] text-2xl hover:bg-[#00ffff] hover:text-black transition-none uppercase"
                  >
                    [ RESUME_PROCESS ]
                  </button>
                </>
              ) : null}
            </div>
          )}
        </div>
      </div>
      
      <div className="mt-4 text-[#ff00ff] text-xl flex gap-8 bg-black border-2 border-[#00ffff] px-4 py-1">
        <span>INPUT: W/A/S/D</span>
        <span>INTERRUPT: SPACE</span>
      </div>
    </div>
  );
}
