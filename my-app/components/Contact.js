import { socials } from '../data/content';
import styles from '../styles/Contact.module.css';

const icons = {
  GitHub: (
    <>
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.4 5.4 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </>
  ),
  LinkedIn: (
    <>
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect x="2" y="9" width="4" height="12" />
      <circle cx="4" cy="4" r="2" />
    </>
  ),
  Email: (
    <>
      <rect x="2" y="4" width="20" height="16" rx="2" />
      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
    </>
  ),
};

// Skyline buildings: [height, width] in px.
const BUILDINGS = [
  [90, 70], [150, 50], [70, 90], [200, 60], [120, 80], [60, 110], [170, 60], [110, 90],
  [230, 70], [80, 100], [140, 60], [190, 80], [70, 90], [120, 60], [160, 70], [90, 100],
];
const SUN = [[112, 18, '#f2c14e'], [192, 18, '#f7a13a'], [240, 18, '#fe7f2d'], [272, 14, '#fe7f2d'], [288, 10, '#e5602a'], [296, 6, '#c94a28']];

export default function Contact() {
  return (
    <section id="contact" className={styles.contact}>
      <div className="wrap">
        <h2 className="px title"><span>04.</span> Get in Contact</h2>
        <p className={styles.text}>
          Thank you for checking out my work! Whether it’s a role, a project, or the best sunset spot in the city,
          my inbox is open.
        </p>
        <a href="mailto:hiruneshan@gmail.com" className={`btn ${styles.cta}`}>Say Hello</a>

        <div className={styles.socials}>
          {socials.map((s) => (
            <a key={s.name} href={s.url} aria-label={s.name} target={s.url.startsWith('http') ? '_blank' : undefined} rel="noreferrer">
              <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                {icons[s.name]}
              </svg>
            </a>
          ))}
        </div>
      </div>

      <div className={styles.skyline} aria-hidden="true">
        <div className={styles.sun}>
          {SUN.map(([w, h, c]) => <span key={w} style={{ width: w, height: h, background: c }} />)}
        </div>
        <div className={styles.city}>
          {BUILDINGS.map(([h, w], i) => <span key={i} className={styles.building} style={{ height: h, width: w }} />)}
        </div>
      </div>

      <footer className={styles.footer}>
        Built and designed by&nbsp;<a href="https://github.com/hiruneshan/Personal-Portfolio" target="_blank" rel="noreferrer">Hiru Wijemanne</a>&nbsp;· Toronto
      </footer>
    </section>
  );
}
