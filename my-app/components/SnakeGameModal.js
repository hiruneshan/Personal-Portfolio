import { useEffect, useState } from 'react';
import styles from '../styles/SnakeGameModal.module.css';
import SnakeGame from './SnakeGame';
import AStarSnakeGame from './AStarSnakeGame';

export default function SnakeGameModal({ onClose }) {
  const [aiMode, setAiMode] = useState(false);
  const [docOpen, setDocOpen] = useState(false);

  // Lock page scroll and close on Escape while open.
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose();
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [onClose]);

  return (
    <div className={styles.overlay} onClick={onClose}>
      <div className={styles.modal} role="dialog" aria-modal="true" aria-label="Snake game" onClick={(e) => e.stopPropagation()}>
        <button className={styles.close} onClick={onClose} aria-label="Close">×</button>

        {aiMode ? <AStarSnakeGame isPaused={docOpen} /> : <SnakeGame isPaused={docOpen} />}

        {docOpen && (
          <div className={styles.doc}>
            <button className={styles.close} onClick={() => setDocOpen(false)} aria-label="Close notes">×</button>
            <p>
              This mode is played by an <b>algorithm-driven player</b> using <b>A* pathfinding</b>. Every tick it
              finds the <b>shortest safe path</b> to the food by weighing the distance travelled against an
              estimate of the distance left. The snake’s body counts as <b>obstacles</b>, the grid <b>wraps around</b>,
              and the path is recalculated as the board changes. When no path exists, a <b>flood-fill fallback</b>
              picks the move with the most open space. It’s deterministic logic, not machine learning. When the
              snake finally runs out of room on the <b>15×15 grid</b>, the score resets.
            </p>
          </div>
        )}

        <div className={styles.actions}>
          <button className={styles.action} onClick={() => { setAiMode(!aiMode); setDocOpen(false); }}>
            {aiMode ? 'Play it yourself' : 'Watch AI play (A*)'}
          </button>
          {aiMode && (
            <button className={styles.action} onClick={() => setDocOpen(!docOpen)}>How it works</button>
          )}
        </div>
      </div>
    </div>
  );
}
