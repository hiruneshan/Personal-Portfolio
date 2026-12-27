import Image from 'next/image';
import portrait from '../public/images/img2.jpeg';
import { stack } from '../data/content';
import styles from '../styles/About.module.css';

export default function About() {
  return (
    <section id="about" className="wrap section">
      <h2 className="px title"><span>01.</span> About Me</h2>

      <div className={styles.row}>
        <figure className={styles.figure}>
          <span className={styles.corner} aria-hidden="true" />
          <Image
            src={portrait}
            alt="Hiru smiling in a park, standing in front of a large tree"
            className={styles.photo}
            sizes="(max-width: 768px) 90vw, 380px"
            placeholder="blur"
          />
          <figcaption className={styles.caption}>&gt; hover: apply yellow_filter.lut</figcaption>
        </figure>

        <div className={`box ${styles.bio}`}>
          <span className={styles.tail} aria-hidden="true" />
          <h3 className="px boxTitle"># about_me</h3>
          <p>
            Hi, I’m Hiru. I just wrapped up my computer science degree, and my last internship was with the
            Government of Ontario, building software for the province’s justice system. I like backend work, the
            kind of bug that takes three coffees to find, and the moment a messy system finally clicks.
          </p>
          <p>
            I’m a winter person who chases summer light. Snowboarding and ice skating when it’s cold, sunsets over
            the city the rest of the year, always through a yellow filter. Most nights end with a coffee, easy on
            the milk, and one more chapter of whatever sci-fi book I’m lost in.
          </p>
        </div>
      </div>

      <div className={styles.stackRow}>
        <div className={styles.stackIntro}>
          <h3 className="px boxTitle"># stack</h3>
          <p>What I reach for. Every project below lists exactly what it was built with.</p>
        </div>
        <div className={`term ${styles.json}`}>
          <div className={styles.cmd}><span className="prompt">hiru@toronto:~$</span> cat stack.json</div>
          <div className={styles.brace}>{'{'}</div>
          {stack.map(([key, items], i) => (
            <div key={key} className={styles.line}>
              <span className={styles.key}>"{key}":</span>
              <span>[{items.map((x) => `"${x}"`).join(', ')}]{i < stack.length - 1 ? ',' : ''}</span>
            </div>
          ))}
          <div className={styles.brace}>{'}'}</div>
        </div>
      </div>
    </section>
  );
}
