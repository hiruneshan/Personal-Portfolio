import { useEffect, useRef, useState } from 'react';
import styles from '../styles/SnakeGame.module.css';

const SIZE = 15; // tiles per side
const TILE = 20; // px per tile
const SPEED = 100; // ms per move
const START = [{ x: 10, y: 10 }];
const ARROWS = {
  ArrowUp: { x: 0, y: -1 },
  ArrowDown: { x: 0, y: 1 },
  ArrowLeft: { x: -1, y: 0 },
  ArrowRight: { x: 1, y: 0 },
};

// A random tile the snake isn't on, or null when the board is full.
function freeTile(snake) {
  const taken = new Set(snake.map((p) => p.y * SIZE + p.x));
  const free = [];
  for (let i = 0; i < SIZE * SIZE; i++) if (!taken.has(i)) free.push(i);
  if (!free.length) return null;
  const i = free[Math.floor(Math.random() * free.length)];
  return { x: i % SIZE, y: Math.floor(i / SIZE) };
}

// autopilot(snake, food, size) -> direction. Without it, arrow keys steer.
export default function SnakeGame({ autopilot = null, isPaused = false }) {
  const canvasRef = useRef(null);
  // The loop reads and writes game state here; React state is only for what the page shows.
  const game = useRef({ snake: START, food: null, dir: { x: 0, y: 0 }, queue: [], over: false });
  const paused = useRef(isPaused);
  const [score, setScore] = useState(0);
  const [status, setStatus] = useState(autopilot ? 'playing' : 'ready');
  const [banner, setBanner] = useState(!autopilot);

  useEffect(() => { paused.current = isPaused; }, [isPaused]);

  useEffect(() => {
    const s = game.current;
    const ctx = canvasRef.current.getContext('2d');

    const draw = () => {
      ctx.fillStyle = '#12222e';
      ctx.fillRect(0, 0, SIZE * TILE, SIZE * TILE);
      if (s.food) {
        ctx.fillStyle = '#fe7f2d';
        ctx.fillRect(s.food.x * TILE, s.food.y * TILE, TILE, TILE);
      }
      ctx.fillStyle = '#f2c14e';
      s.snake.forEach((p) => ctx.fillRect(p.x * TILE, p.y * TILE, TILE, TILE));
    };

    const restart = () => {
      Object.assign(s, { snake: START, food: freeTile(START), dir: { x: 0, y: 0 }, queue: [], over: false });
      setScore(0);
    };

    const tick = () => {
      if (s.over || paused.current) return;
      if (autopilot) s.queue = [autopilot(s.snake, s.food, SIZE)];
      if (s.queue.length) s.dir = s.queue.shift();
      if (!s.dir.x && !s.dir.y) return;

      const head = {
        x: (s.snake[0].x + s.dir.x + SIZE) % SIZE,
        y: (s.snake[0].y + s.dir.y + SIZE) % SIZE,
      };
      const eats = head.x === s.food.x && head.y === s.food.y;
      const body = eats ? s.snake : s.snake.slice(0, -1); // the tail moves away unless the snake grows

      if (body.some((p) => p.x === head.x && p.y === head.y)) {
        if (autopilot) restart();
        else {
          s.over = true;
          setStatus('over');
        }
      } else {
        s.snake = [head, ...body];
        if (eats) {
          setScore((n) => n + 1);
          s.food = freeTile(s.snake);
          if (!s.food) restart(); // filled the whole board
        }
      }
      draw();
    };

    const onKey = (e) => {
      const d = ARROWS[e.key];
      if (!d) return;
      e.preventDefault();
      if (autopilot || s.over) return;
      const last = s.queue[s.queue.length - 1] || s.dir;
      if ((d.x && last.x) || (d.y && last.y)) return; // same axis: no reversing into yourself
      if (s.queue.length < 3) s.queue.push(d);
      setStatus('playing');
    };

    s.food = freeTile(s.snake);
    draw();
    const id = setInterval(tick, SPEED);
    const bannerTimer = setTimeout(() => setBanner(false), 30000);
    window.addEventListener('keydown', onKey);
    s.restart = () => { restart(); setStatus('ready'); draw(); };
    return () => {
      clearInterval(id);
      clearTimeout(bannerTimer);
      window.removeEventListener('keydown', onKey);
    };
  }, [autopilot]);

  return (
    <div className={styles.gameWrapper}>
      {banner && <div className={styles.welcomeBanner}>A tiny game I made. Enjoy!</div>}
      <div className={styles.scoreBoard}>SCORE: {score}</div>
      <div className={styles.gameContainer}>
        <canvas ref={canvasRef} width={SIZE * TILE} height={SIZE * TILE} className={styles.gameCanvas} />
        <div className={styles.gameOverlay}>
          {status === 'over' && (
            <div className={styles.gameOverText}>
              GAME OVER
              <button onClick={() => game.current.restart()}>RESTART</button>
            </div>
          )}
          {status === 'ready' && <div className={styles.startText}>Use Arrow Keys to Start</div>}
        </div>
      </div>
    </div>
  );
}
