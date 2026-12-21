import React from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import { CONTACT_INFO } from '../data/portfolio';

const HERO_PILLARS = [
  { num: '#01', label: 'UX Research', href: '#workflow' },
  { num: '#02', label: 'UI Systems', href: '#workflow' },
  { num: '#03', label: 'Framer Motion', href: '#projects' },
  { num: '#04', label: 'React & Angular', href: '#experience' },
];

export function Hero() {
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const sx = useSpring(px, { stiffness: 120, damping: 20 });
  const sy = useSpring(py, { stiffness: 120, damping: 20 });

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    px.set((e.clientX / window.innerWidth - 0.5) * 14);
    py.set((e.clientY / window.innerHeight - 0.5) * 10);
  };

  return (
    <section className="hero" id="home" onMouseMove={handleMouseMove}>
      <div className="hero-backdrop" aria-hidden="true">
        <svg className="hero-topo" viewBox="0 0 1440 900" preserveAspectRatio="none">
          <path d="M-80 220 C240 120 420 340 720 260 C1020 180 1180 40 1520 160" fill="none" stroke="rgba(255,255,255,0.16)" strokeWidth="1" />
          <path d="M-80 340 C260 240 480 460 760 360 C1060 250 1220 160 1520 280" fill="none" stroke="rgba(255,255,255,0.12)" strokeWidth="1" />
          <path d="M-80 680 C220 560 540 780 860 660 C1140 550 1300 440 1520 560" fill="none" stroke="rgba(255,255,255,0.14)" strokeWidth="1" />
        </svg>
        <motion.div
          className="hero-glow-magenta"
          animate={{ x: [0, 35, 0], y: [0, 24, 0] }}
          transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.div
          className="hero-glow-crimson"
          animate={{ x: [0, -30, 0], y: [0, -22, 0] }}
          transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
        />
      </div>

      <aside className="social-rail" aria-label="Social links">
        <span className="social-rail__label">Follow Me On</span>
        <span className="social-rail__line" aria-hidden="true" />
        <a className="social-rail__btn" href={CONTACT_INFO.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
          in
        </a>
        <a className="social-rail__btn" href={`mailto:${CONTACT_INFO.email}`} aria-label="Email">
          @
        </a>
        <a
          className="social-rail__btn"
          href="https://www.figma.com/design/eHzoE8BWF5FINNU39u6YGp/second-process?node-id=2369-21&t=LT6j68hrpaZ1vgNv-1"
          target="_blank"
          rel="noreferrer"
          aria-label="Figma"
        >
          Fg
        </a>
      </aside>

      <div className="container hero-content">
        <div className="hero-stage-grid">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          >
            <p className="hero-kicker">Welcome to my portfolio!</p>
            <h1 className="hero-title">
              UI/UX <span>Designer.</span>
            </h1>
            <p className="hero-bio">
              I&apos;m <strong>Shaik Safiudeen</strong>, a UI/UX Designer crafting
              research-backed web &amp; mobile products in <strong>Figma</strong>,{' '}
              <strong>Framer</strong>, and seamless <strong>React &amp; Angular</strong> handoffs.
            </p>
            <div className="hero-actions">
              <a
                href={CONTACT_INFO.resume}
                download="Shaik_Safiudeen_Resume.pdf"
                target="_blank"
                rel="noreferrer"
                className="btn-solid-accent"
              >
                Download CV
              </a>
              <a href="#projects" className="btn-ghost-pill">
                See my work →
              </a>
            </div>
          </motion.div>

          <motion.div
            className="hero-visual"
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="portrait-rings">
              <span className="portrait-ring portrait-ring--outer" aria-hidden="true" />
              <span className="portrait-ring portrait-ring--mid" aria-hidden="true" />

              <motion.svg
                className="float-3d float-3d--top"
                width="56"
                height="56"
                viewBox="0 0 64 64"
                aria-hidden="true"
                animate={{ y: [0, -10, 0], rotate: [0, 4, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
              >
                <defs>
                  <linearGradient id="prismGradReact" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#ff8f5c" />
                    <stop offset="100%" stopColor="#d926a9" />
                  </linearGradient>
                </defs>
                <polygon points="32,6 58,52 10,46" fill="url(#prismGradReact)" />
                <polygon points="32,6 58,52 38,56" fill="rgba(255,255,255,0.24)" />
              </motion.svg>

              <div className="portrait-oval">
                <motion.img
                  className="hero-portrait"
                  src="./assets/profile-portrait-oRNEfx-C.png"
                  alt="Shaik Safiudeen portrait"
                  style={{ x: sx, y: sy, scale: 1.06 }}
                />
              </div>

              <motion.svg
                className="float-3d float-3d--bottom"
                width="60"
                height="60"
                viewBox="0 0 64 64"
                aria-hidden="true"
                animate={{ y: [0, 10, 0], rotate: [0, -5, 0] }}
                transition={{ duration: 5.4, repeat: Infinity, ease: 'easeInOut' }}
              >
                <path
                  d="M18 18 C36 10, 48 22, 24 30 C10 35, 50 42, 26 52"
                  fill="none"
                  stroke="url(#prismGradReact)"
                  strokeWidth="8"
                  strokeLinecap="round"
                />
              </motion.svg>
            </div>
          </motion.div>
        </div>

        <motion.div
          className="hero-bottom-bar"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.32 }}
        >
          <a href="#about" className="scroll-hint">
            <span className="mouse-icon" aria-hidden="true">
              <motion.span
                className="mouse-wheel"
                animate={{ y: [0, 8, 0], opacity: [1, 0, 1] }}
                transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
              />
            </span>
            <span>Scroll down</span>
          </a>

          <div className="hero-pillars-inline">
            {HERO_PILLARS.map((pillar) => (
              <a key={pillar.num} href={pillar.href} className="hero-pillar">
                <span className="pillar-num">{pillar.num}</span>
                <span className="pillar-label">{pillar.label}</span>
              </a>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
