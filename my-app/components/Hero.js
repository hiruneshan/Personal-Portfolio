import styles from '../styles/Hero.module.css';

// 5 x 7 tile grid over the room illustration. 0 = empty tile.
const PATTERN = '01111' + '00111' + '01111' + '00011' + '00111' + '01111' + '11111';
// One tint per row: a pixel sunset from navy down to orange.
const TINTS = ['#12222e', '#1a2c38', '#33305a', '#5b3656', '#93443f', '#cf5f2e', '#fe7f2d'];

export default function Hero() {
  return (
    <section id="top" className={styles.hero}>
      <div className={`wrap ${styles.inner}`}>
        <div className={styles.text}>
          <span className={styles.intro}>Hi, I'm</span>
          <h1 className={`pxBig ${styles.name}`}>HIRU<br />WIJEMANNE</h1>
          <p className={styles.tagline}>I build cool things!</p>
          <p className={styles.sub}>
            A Toronto-based new grad who likes coffee with less milk and systems that refuse to crash.
          </p>

          <div className={`term ${styles.status}`}>
            <div><span className="prompt">&gt;</span> location: <span className={styles.gold}>Toronto, ON</span></div>
            <div><span className="prompt">&gt;</span> status: online, probably holding a coffee</div>
            <div><span className="prompt">&gt;</span> next_quest: golden hour @ 16:51<span className={styles.cursor} /></div>
          </div>

          <a href="#contact" className={`btn ${styles.cta}`}>Say Hello</a>
        </div>
      </div>

      <div className={styles.art} aria-hidden="true">
        {[...PATTERN].map((on, i) => {
          const row = Math.floor(i / 5);
          return (
            <span
              key={i}
              className={on === '1' ? styles.tile : styles.empty}
              style={{
                backgroundPosition: `${(i % 5) * 25}% ${(row / 6) * 100}%`,
                '--tint': TINTS[row],
                animationDelay: `${row * 90}ms`,
              }}
            />
          );
        })}
      </div>
    </section>
  );
}
