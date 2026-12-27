import { useState } from 'react';
import { experience } from '../data/content';
import styles from '../styles/Experience.module.css';

export default function Experience() {
  const [picked, setPicked] = useState(0);
  const role = experience[picked];

  return (
    <section id="experience" className="wrap section">
      <h2 className="px title"><span>02.</span> Quest Log</h2>

      <div className={styles.layout}>
        <div className={styles.list}>
          {experience.map((r, i) => (
            <button
              key={r.role + r.date}
              className={`${styles.item} ${i === picked ? styles.active : ''}`}
              aria-pressed={i === picked}
              onClick={() => setPicked(i)}
            >
              <span className={styles.iconBox}><span className={`${styles.icon} ${styles[r.icon]}`} /></span>
              <span className={styles.label}>
                <span className={styles.type}>{r.type}</span>
                <span>{r.company}</span>
              </span>
            </button>
          ))}
        </div>

        <article className={`box ${styles.card}`}>
          <div className={styles.head}>
            <h3 className={styles.role}>{role.role}</h3>
            <span className={styles.date}>{role.date}</span>
          </div>
          <p className={styles.company}>{role.company}</p>
          <div className={styles.meta}>
            <span>■ {role.status}</span>
            <span>⌖ {role.location}</span>
          </div>
          <div className={styles.rule} aria-hidden="true" />
          <ul className={styles.points}>
            {role.points.map((p) => <li key={p}>{p}</li>)}
          </ul>
        </article>
      </div>
    </section>
  );
}
