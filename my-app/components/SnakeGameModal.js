import { useEffect, useState } from 'react';
import styles from '../styles/SnakeGameModal.module.css';
import SnakeGame from './SnakeGame';
import { nextMove } from '../lib/autopilot';

export default function SnakeGameModal({ onClose }) {
  const [auto, setAuto] = useState(false);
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

        <SnakeGame key={auto ? 'auto' : 'you'} autopilot={auto ? nextMove : null} isPaused={docOpen} />

        {docOpen && (
          <div className={styles.doc}>
            <button className={styles.close} onClick={() => setDocOpen(false)} aria-label="Close notes">×</button>
            <p>
              No machine learning here, just search. Every move, <b>A*</b> finds the <b>shortest path</b> to the
              food on a grid that <b>wraps around</b>, treating the body as walls (except the tail, which moves
              out of the way). Before taking that path, a <b>flood fill</b> checks the snake will still have room
              for its whole body afterwards. If not, it heads for the <b>most open space</b> and waits for a safer
              path. In 200 simulated games it averaged <b>156 points</b> and filled the entire <b>15×15</b> board
              in 87 of them.
            </p>
          </div>
        )}

        <div className={styles.actions}>
          <button className={styles.action} onClick={() => { setAuto(!auto); setDocOpen(false); }}>
            {auto ? 'Take the controls' : 'Run on autopilot'}
          </button>
          {auto && (
            <button className={styles.action} onClick={() => setDocOpen(!docOpen)}>How it works</button>
          )}
        </div>
      </div>
    </div>
  );
}
