import { useState } from 'react';
import styles from '../styles/Nav.module.css';

const links = [
  ['about', 'About'],
  ['experience', 'Experience'],
  ['projects', 'Work'],
  ['contact', 'Contact'],
];

export default function Nav() {
  const [open, setOpen] = useState(false);

  return (
    <header className={styles.nav}>
      <div className={styles.bar}>
        <a href="#top" className={`pxBig ${styles.logo}`}>HW</a>
        <button
          className={styles.toggle}
          aria-expanded={open}
          aria-controls="site-menu"
          aria-label="Menu"
          onClick={() => setOpen(!open)}
        >
          <span /><span /><span />
        </button>
        <nav id="site-menu" aria-label="Sections" className={`${styles.links} ${open ? styles.open : ''}`}>
          {links.map(([id, label], i) => (
            <a key={id} href={`#${id}`} className={`px ${styles.link}`} onClick={() => setOpen(false)}>
              <span className="num">0{i + 1}.</span> {label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
