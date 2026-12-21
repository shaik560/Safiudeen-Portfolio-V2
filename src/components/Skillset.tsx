import { useState } from 'react';
import { motion } from 'framer-motion';
import { PROCESS_STEPS, TOOLS } from '../data/portfolio';
import { SpotlightCard } from './MotionPrimitives';

export function Skillset() {
  const [activeStep, setActiveStep] = useState(0);

  return (
    <section className="section" id="workflow">
      <div className="container">
        <motion.div
          className="section-head"
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55 }}
        >
          <div>
            <span className="section-kicker">#03 · Workflow &amp; Stack</span>
            <h2 className="section-title">
              Process &amp; <span>Tools.</span>
            </h2>
          </div>
          <p className="section-desc">
            Structured from discovery to dev-mode handoff, powered by modern
            design and no-code build tools.
          </p>
        </motion.div>

        <div className="workflow-grid">
          {PROCESS_STEPS.map((item, idx) => (
            <button
              key={item.step}
              type="button"
              className={`workflow-card ${activeStep === idx ? 'is-active' : ''}`}
              onClick={() => setActiveStep(idx)}
            >
              <span className="num">#{item.step}</span>
              <h3>{item.title}</h3>
              <p>{item.detail}</p>
            </button>
          ))}
        </div>

        <div className="tools-bento">
          {TOOLS.map((tool, index) => (
            <SpotlightCard key={tool.name} delay={index * 0.04}>
              <div className="tool-head">
                <div
                  className="tool-logo"
                >
                  {tool.logo ? (
                    <img src={tool.logo} alt={`${tool.name} logo`} loading="lazy" />
                  ) : (
                    <span aria-hidden="true">{tool.name.charAt(0)}</span>
                  )}
                </div>
                <span className="tool-cat">{tool.category}</span>
              </div>
              <h3 className="tool-name">{tool.name}</h3>
              <p className="tool-note">{tool.note}</p>
            </SpotlightCard>
          ))}
        </div>
      </div>
    </section>
  );
}
