import { Fragment, useState } from 'react';
import { experience } from '../data/content';
import styles from '../styles/Experience.module.css';

export default function Experience() {
  const [picked, setPicked] = useState(0);

  const pick = (i, button) => {
    setPicked(i);
    // On small screens the card above closes, which can pull the tapped job under the header.
    requestAnimationFrame(() => {
      if (button.getBoundingClientRect().top < 72) button.scrollIntoView();
    });
  };

  return (
    <section id="experience" className="wrap section">
      <h2 className="px title"><span>02.</span> Quest Log</h2>
      <p className="lead">Where I have worked so far. Pick a quest to see what I did.</p>

      {/* Small screens: details open under the job. Wide screens: the grid moves them to the right column. */}
      <div className={styles.layout} style={{ '--jobs': experience.length }}>
        {experience.map((r, i) => (
          <Fragment key={r.role + r.date}>
            <button
              className={`${styles.item} ${i === picked ? styles.active : ''}`}
              aria-expanded={i === picked}
              onClick={(e) => pick(i, e.currentTarget)}
            >
              <span className={styles.iconBox}><span className={`${styles.icon} ${styles[r.icon]}`} /></span>
              <span className={styles.label}>
                <span className={styles.type}>{r.type}</span>
                <span className={styles.small}>{r.role}</span>
                <span className={styles.org}>{r.company}</span>
                <span className={`${styles.org} ${styles.small}`}>{r.date}</span>
              </span>
            </button>

            {i === picked && (
              <article className={`box ${styles.card}`}>
                <div className={`${styles.head} ${styles.large}`}>
                  <h3 className={styles.role}>{r.role}</h3>
                  <span className={styles.date}>{r.date}</span>
                </div>
                <p className={styles.company}>{r.team && <span className={styles.team}>{r.team}</span>}<span className={styles.large}>{r.team && ' - '}{r.company}</span></p>
                <div className={styles.meta}>
                  <span>■ {r.status}</span>
                  <span>⌖ {r.location}</span>
                </div>
                <div className={`${styles.rule} ${styles.large}`} aria-hidden="true" />
                <ul className={styles.points}>
                  {r.points.map((p) => <li key={p}>{p}</li>)}
                </ul>
                {r.tech && (
                  <div className={styles.tags}>
                    {r.tech.map((t) => <span key={t} className="chip">{t}</span>)}
                  </div>
                )}
              </article>
            )}
          </Fragment>
        ))}
      </div>
    </section>
  );
}
