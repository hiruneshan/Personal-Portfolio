import { useState } from 'react';
import { featured, more } from '../data/content';
import Demo from './Demo';
import styles from '../styles/Projects.module.css';

// Label [background, text] per kind. A new kind falls back to cream.
const LABELS = {
  Web: ['var(--orange)', 'var(--line)'],
  Data: ['var(--gold)', 'var(--line)'],
  Algorithms: ['var(--ember)', 'var(--cream)'],
  'C++': ['var(--cream)', 'var(--line)'],
  Java: ['var(--teal)', 'var(--cream)'],
};
const FILTERS = ['All', ...new Set(more.map((p) => p.kind))];

// Case study / source / live links; any that are empty are skipped.
function Links({ p, className }) {
  const links = [[p.study, 'case study'], [p.code, '</> source'], [p.live, '▶ live']].filter(([url]) => url);
  if (!links.length) return null;
  return (
    <span className={className}>
      {links.map(([url, label]) => (
        <a key={label} href={url} target="_blank" rel="noreferrer">{label}</a>
      ))}
    </span>
  );
}

export default function Projects() {
  const [filter, setFilter] = useState('All');
  const [all, setAll] = useState(false);
  const shown = filter === 'All' ? more : more.filter((p) => p.kind === filter);

  return (
    <section id="projects" className="wrap section">
      <h2 className="px title"><span>03.</span> The Arcade</h2>
      <p className="lead">Some cool projects I have worked on.</p>

      <div className={styles.featured}>
        {featured.map((p) => (
          <article key={p.title} className={`${styles.card} ${p.wide ? styles.wide : ''}`}>
            <div className={styles.cardTop}>
              <span className={styles.kind}>{p.kind}</span>
              <Links p={p} className={styles.links} />
            </div>
            <h3 className={`px ${styles.cardTitle}`}>{p.title}</h3>
            <p className={styles.desc}>{p.desc}</p>
            {p.demo && <Demo {...p.demo} className={styles.demo} />}
            {p.stats && (
              <dl className={styles.stats}>
                {p.stats.map(([num, label]) => (
                  <div key={label}><dt className="px">{num}</dt><dd>{label}</dd></div>
                ))}
              </dl>
            )}
            <div className={styles.tags}>
              {p.tech.map((t) => <span key={t} className="chip">{t}</span>)}
            </div>
          </article>
        ))}
      </div>

      <div className={styles.moreHead}>
        <h3 className="px boxTitle"># cartridges</h3>
        <div className={styles.filters} role="group" aria-label="Filter projects">
          {FILTERS.map((f) => (
            <button key={f} className={styles.filter} aria-pressed={filter === f} onClick={() => setFilter(f)}>
              {f}
            </button>
          ))}
        </div>
      </div>

      <div className={`${styles.carts} ${all ? '' : styles.short}`}>
        {shown.map((p) => (
          <article key={p.title} className={styles.cart}>
            <div className={styles.label} style={{ background: (LABELS[p.kind] || [])[0], color: (LABELS[p.kind] || [])[1] }}>
              <span className={styles.cartKind}>{p.kind}</span>
              <h4 className={styles.cartTitle}>{p.title}</h4>
              <p className={styles.cartDesc}>{p.desc}</p>
            </div>
            <div className={styles.cartFoot}>
              <span>{p.tech.join(' · ')}</span>
              <Links p={p} className={styles.cartLinks} />
            </div>
          </article>
        ))}
      </div>
      {!all && shown.length > 3 && (
        <button className={`btn ${styles.showMore}`} onClick={() => setAll(true)}>
          Show {shown.length - 3} more
        </button>
      )}
    </section>
  );
}
