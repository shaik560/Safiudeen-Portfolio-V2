import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { EDUCATION, EXPERIENCES } from '../data/portfolio';

export function Experience() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 75%', 'end 75%'],
  });
  const scaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section className="section" id="experience">
      <div className="container">
        <motion.div
          className="section-head"
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55 }}
        >
          <div>
            <span className="section-kicker">#04 · Career Journey</span>
            <h2 className="section-title">
              Where I&apos;ve <span>Worked.</span>
            </h2>
          </div>
          <p className="section-desc">
            From freelance foundations and remote Framer shipping to
            cross-functional product teams.
          </p>
        </motion.div>

        <div className="timeline-wrap" ref={containerRef}>
          <div className="timeline-track" aria-hidden="true">
            <motion.div className="timeline-progress" style={{ scaleY }} />
          </div>

          {EXPERIENCES.map((exp, idx) => (
            <motion.div
              className="timeline-item"
              key={`${exp.company}-${exp.role}`}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
            >
              <span className="timeline-node" aria-hidden="true" />
              <article className="timeline-card">
                <div className="timeline-top">
                  <h3>{exp.role}</h3>
                  <span className="timeline-period">{exp.period}</span>
                </div>
                <p className="timeline-company">{exp.company}</p>
                <ul>
                  {exp.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
                <div className="chip-wrap">
                  {exp.skills.map((skill) => (
                    <span className="chip" key={skill}>
                      {skill}
                    </span>
                  ))}
                </div>
              </article>
            </motion.div>
          ))}

          <motion.div
            className="timeline-item"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.12 }}
          >
            <span className="timeline-node timeline-node--edu" aria-hidden="true" />
            <article className="timeline-card">
              <div className="timeline-top">
                <h3>{EDUCATION.degree}</h3>
                <span className="timeline-period">{EDUCATION.period}</span>
              </div>
              <p className="timeline-company" style={{ marginBottom: 0 }}>
                {EDUCATION.detail}
              </p>
            </article>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
