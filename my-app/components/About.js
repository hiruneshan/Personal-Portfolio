import { Fragment } from 'react';
import Image from 'next/image';
import portrait from '../public/images/img2.jpeg';
import { stack } from '../data/content';
import styles from '../styles/About.module.css';

// JSON punctuation, hidden on phones where the stack reads as a plain table
const Punct = ({ children }) => <span className={styles.punct}>{children}</span>;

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
          <figcaption className={styles.caption}>&gt; <span className={styles.verb} />: yellow_filter.lut</figcaption>
        </figure>

        <div className={`box ${styles.bio}`}>
          <span className={styles.tail} aria-hidden="true" />
          <h3 className="px boxTitle"># about_me</h3>
          <p>
            Hi, I recently wrapped up my studies in Computer Programming and Analysis, and I spend a good chunk of
            my time building things with code. Lately, I have been working on RAG systems, trying to make website
            chatbots a little less frustrating, a little smarter, and hopefully free.
            <span className={styles.more}>
              {' '}I also enjoy finding ways to simplify everyday processes for small and medium-sized businesses by
              building tools that make their work easier.
            </span>
          </p>
          <p>
            When I am not banging my head against a wall over a stubborn bug, you will probably find me chasing
            sunsets, snowboarding, ice skating, or finding any excuse to enjoy the snow.
            <span className={styles.more}>
              {' '}I am also a big fan of books, the smell of old pages, discovering new cuisines, and pretty much
              anything that involves good food.
            </span>
          </p>
        </div>
      </div>

      <div className={styles.stackRow}>
        <div className={styles.stackIntro}>
          <h3 className="px boxTitle"># stack</h3>
          <p>What I reach for. Every project below lists exactly what it was built with.</p>
        </div>
        <div className={`term ${styles.json}`}>
          <div className={styles.cmd}><span className="prompt">hiru@toronto:~$</span> cat stack<span className={styles.punct}>.json</span></div>
          <div className={styles.brace}>{'{'}</div>
          {stack.map(([key, items], i) => (
            <div key={key} className={styles.line}>
              <span className={styles.key}><Punct>"</Punct>{key}<Punct>":</Punct></span>
              <span>
                <Punct>[</Punct>
                {items.map((x, n) => (
                  <Fragment key={x}>
                    {n > 0 && ' '}
                    <span className={styles.skill}><Punct>"</Punct>{x}<Punct>"</Punct>{n < items.length - 1 && ','}</span>
                  </Fragment>
                ))}
                <Punct>]{i < stack.length - 1 ? ',' : ''}</Punct>
              </span>
            </div>
          ))}
          <div className={styles.brace}>{'}'}</div>
        </div>
      </div>
    </section>
  );
}
