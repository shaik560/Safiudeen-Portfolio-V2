import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, X } from 'lucide-react';
import {
  PROJECT_FILTERS,
  PROJECTS,
  ProjectCategory,
  ProjectItem,
} from '../data/portfolio';
import { ProjectArt } from './ProjectArt';

function CaseStudyModal({
  project,
  onClose,
}: {
  project: ProjectItem;
  onClose: () => void;
}) {
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKeyDown);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [onClose]);

  return (
    <motion.div
      className="modal-backdrop"
      role="presentation"
      onClick={onClose}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <motion.div
        className="modal-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="case-study-title"
        onClick={(e) => e.stopPropagation()}
        initial={{ opacity: 0, y: 24, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 16, scale: 0.97 }}
        transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
      >
        <button
          type="button"
          className="modal-close"
          onClick={onClose}
          aria-label="Close case study"
        >
          <X size={18} />
        </button>

        <div className="chip-wrap">
          {project.tags.map((tag) => (
            <span className="chip" key={tag}>
              {tag}
            </span>
          ))}
        </div>

        <h3 className="modal-title" id="case-study-title">
          {project.title}
        </h3>
        <p className="modal-role">
          {project.role} · {project.year}
        </p>

        <h4 className="modal-section-title">Overview</h4>
        <p>{project.overview}</p>

        <h4 className="modal-section-title">Problem</h4>
        <p>{project.problem}</p>

        <h4 className="modal-section-title">Process</h4>
        <ul>
          {project.process.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ul>

        <h4 className="modal-section-title">Solution</h4>
        <p>{project.solution}</p>

        <div className="stat-grid">
          {project.stats.map((stat) => (
            <div className="stat-box" key={stat.label}>
              <strong>{stat.value}</strong>
              <span>{stat.label}</span>
            </div>
          ))}
        </div>

        {project.link && (
          <div style={{ marginTop: 20 }}>
            <a
              href={project.link.href}
              target="_blank"
              rel="noreferrer"
              className="pill-cta"
            >
              {project.link.label}
              <span className="pill-cta__circle" aria-hidden="true">
                <ArrowRight size={15} />
              </span>
            </a>
          </div>
        )}
      </motion.div>
    </motion.div>
  );
}

export function Projects() {
  const [filter, setFilter] = useState<'all' | ProjectCategory>('all');
  const [selected, setSelected] = useState<ProjectItem | null>(null);

  const visibleProjects =
    filter === 'all' ? PROJECTS : PROJECTS.filter((p) => p.category === filter);

  return (
    <section className="section" id="projects">
      <div className="container">
        <motion.div
          className="section-head"
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55 }}
        >
          <div>
            <span className="section-kicker">#02 · Selected Work</span>
            <h2 className="section-title">
              Crafted <span>Case Studies.</span>
            </h2>
          </div>
          <p className="section-desc">
            Agency builds, freelance systems, and solo product concepts. Click
            any card to inspect the full case study.
          </p>
        </motion.div>

        <div className="filter-bar" role="tablist" aria-label="Filter projects by category">
          {PROJECT_FILTERS.map((tab) => {
            const active = filter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                className={`filter-tab ${active ? 'is-active' : ''}`}
                onClick={() => setFilter(tab.id)}
              >
                {active && (
                  <motion.span
                    layoutId="project-filter-pill"
                    className="filter-active-bg"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                  />
                )}
                {tab.label}
              </button>
            );
          })}
        </div>

        <motion.div className="projects-grid" layout>
          <AnimatePresence mode="popLayout">
            {visibleProjects.map((project, idx) => {
              const isFeatured = filter === 'all' && idx === 0;
              return (
                <motion.button
                  key={project.id}
                  layout
                  type="button"
                  className={`project-card ${isFeatured ? 'project-card--featured' : ''}`}
                  style={{ '--card-accent': project.accent } as React.CSSProperties}
                  onClick={() => setSelected(project)}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.45, delay: idx * 0.05 }}
                >
                  <div className="project-thumb">
                    <span className="project-index">#0{idx + 1}</span>
                    <ProjectArt id={project.id} title={project.title} />
                  </div>

                  <div className="project-body">
                    <div>
                      <div className="project-meta">
                        <span>{project.categoryLabel}</span>
                        <span>{project.role}</span>
                      </div>
                      <h3 className="project-title">{project.title}</h3>
                      <p className="project-summary">{project.summary}</p>
                    </div>

                    <div>
                      <div className="chip-wrap" style={{ marginBottom: 16 }}>
                        {project.tags.map((tag) => (
                          <span className="chip" key={tag}>
                            {tag}
                          </span>
                        ))}
                      </div>

                      <div className="project-footer">
                        <span className="case-cta">
                          Read Case Study
                          <span className="case-cta-circle" aria-hidden="true">
                            <ArrowRight size={14} />
                          </span>
                        </span>
                        <span
                          style={{
                            fontFamily: 'var(--font-mono)',
                            fontSize: 11,
                            color: 'var(--text-dim)',
                          }}
                        >
                          {project.stats[0]?.value} {project.stats[0]?.label}
                        </span>
                      </div>
                    </div>
                  </div>
                </motion.button>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>

      <AnimatePresence>
        {selected && (
          <CaseStudyModal project={selected} onClose={() => setSelected(null)} />
        )}
      </AnimatePresence>
    </section>
  );
}
