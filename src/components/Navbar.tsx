import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Menu, X } from 'lucide-react';

interface NavbarProps {
  activeSection: string;
  isScrolled: boolean;
}

const LINKS = [
  { id: 'home', label: 'Home', href: '#home', code: '#01' },
  { id: 'about', label: 'About', href: '#about', code: '#02' },
  { id: 'projects', label: 'Projects', href: '#projects', code: '#03' },
  { id: 'workflow', label: 'Workflow', href: '#workflow', code: '#04' },
  { id: 'contact', label: 'Contact', href: '#contact', code: '#05' },
];

export function Navbar({ activeSection, isScrolled }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      <header className={`site-header ${isScrolled ? 'is-scrolled' : ''}`}>
        <div className="container nav-inner">
          <a href="#home" className="brand" aria-label="Shaik Safiudeen home">
            Safiudeen<span className="brand-dot">.</span>
          </a>

          <nav className="nav-links" aria-label="Primary navigation">
            {LINKS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  className={`nav-link ${isActive ? 'is-active' : ''}`}
                >
                  {item.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-underline"
                      className="nav-pill"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                </a>
              );
            })}
          </nav>

          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <a href="#contact" className="pill-cta">
              Get in touch
              <span className="pill-cta__circle" aria-hidden="true">
                <ArrowRight size={15} />
              </span>
            </a>

            <button
              type="button"
              className="mobile-menu-btn"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label="Toggle navigation menu"
            >
              {mobileOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            className="mobile-drawer"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
          >
            {LINKS.map((item) => (
              <a
                key={item.id}
                href={item.href}
                onClick={() => setMobileOpen(false)}
              >
                <span>{item.label}</span>
                <span style={{ color: 'var(--accent)', fontFamily: 'var(--font-mono)', fontSize: 12 }}>
                  {item.code}
                </span>
              </a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
