import { motion } from 'framer-motion';
import { WORKING_STYLE } from '../data/portfolio';

export function About() {
  return (
    <section className="section" id="about">
      <div className="container">
        <motion.div
          className="section-head"
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
        >
          <div>
            <span className="section-kicker">#01 · Design Philosophy</span>
            <h2 className="section-title">
              Great design should <span>feel invisible.</span>
            </h2>
          </div>
          <p className="section-desc">
            From research to shipped UI, I craft web &amp; mobile products in
            Figma, Framer, React &amp; Angular that connect and convert.
          </p>
        </motion.div>

        <div className="about-grid">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6 }}
          >
            <p className="about-statement">
              I take digital products from <em>messy early ideas</em> to tested
              Figma prototypes, live Framer builds, and clean developer handoffs.
            </p>
            <p className="about-text">
              With a B.Tech in Computer Science &amp; Business Systems, I work
              closely with founders and React/Angular engineering teams to make
              sure spacing, states, and interactions feel effortless in production.
            </p>
            <div className="stat-strip">
              <div className="stat-card">
                <strong>8+</strong>
                <span>Shipped Projects</span>
              </div>
              <div className="stat-card">
                <strong>1.5 yrs</strong>
                <span>Design Craft</span>
              </div>
              <div className="stat-card">
                <strong>5+</strong>
                <span>Client Builds</span>
              </div>
            </div>
          </motion.div>

          <motion.div
            className="about-panel"
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6, delay: 0.08 }}
          >
            <span className="section-kicker" style={{ marginBottom: 6 }}>
              Working Philosophy
            </span>
            <h3 style={{ margin: 0, fontSize: '1.35rem', fontWeight: 700 }}>
              How I work with teams
            </h3>
            <div className="style-list">
              {WORKING_STYLE.map((item) => (
                <div className="style-row" key={item.title}>
                  <span className="num">#{item.number}</span>
                  <div>
                    <strong>{item.title}</strong>
                    <p>{item.note}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
