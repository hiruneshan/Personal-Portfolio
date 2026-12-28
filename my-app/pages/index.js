import { useState } from 'react';
import dynamic from 'next/dynamic';
import Nav from '../components/Nav';
import Hero from '../components/Hero';
import About from '../components/About';
import Experience from '../components/Experience';
import Projects from '../components/Projects';
import Contact from '../components/Contact';
import styles from '../styles/SnakeGameModal.module.css';

// The game only downloads when someone opens it.
const SnakeGameModal = dynamic(() => import('../components/SnakeGameModal'), { ssr: false });

export default function Home() {
  const [gameOpen, setGameOpen] = useState(false);

  return (
    <>
      <Nav />
      <main>
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Contact />
      </main>

      <button className={styles.floatingButton} onClick={() => setGameOpen(true)}>
        <svg aria-hidden="true" width="20" height="20" viewBox="0 0 8 8" shapeRendering="crispEdges">
          <rect x="0" y="5" width="5" height="2" fill="#163E40" />
          <rect x="3" y="1" width="2" height="5" fill="#163E40" />
          <rect x="5" y="1" width="2" height="2" fill="#163E40" />
          <rect x="6" y="1" width="1" height="1" fill="#FE7F2D" />
        </svg>
        SNAKE
      </button>
      {gameOpen && <SnakeGameModal onClose={() => setGameOpen(false)} />}
    </>
  );
}
