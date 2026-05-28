import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ExternalLink, Filter, Github } from 'lucide-react';
import SectionHeading from './SectionHeading.jsx';
import { projectFilters, projects } from '../data/portfolio.js';

const Projects = () => {
  const [activeFilter, setActiveFilter] = useState('All');
  const filteredProjects =
    activeFilter === 'All'
      ? projects
      : projects.filter((project) => project.category === activeFilter);

  return (
    <section id="projects" className="section-shell">
      <div className="container-shell">
        <SectionHeading
          eyebrow="Projects"
          title="Work that feels"
          highlight="real and useful"
          description="Three standout builds that show responsive frontend execution, API usage, practical utility, and a clean product mindset."
        />

        <div className="mt-10 flex flex-wrap items-center gap-3">
          <span className="badge-chip">
            <Filter size={14} />
            Filter projects
          </span>
          {projectFilters.map((filter) => (
            <button
              key={filter}
              type="button"
              className={`filter-button ${activeFilter === filter ? 'filter-button-active' : ''}`}
              onClick={() => setActiveFilter(filter)}
            >
              {filter}
            </button>
          ))}
        </div>

        <motion.div layout className="mt-10 grid gap-6 lg:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => (
              <motion.article
                key={project.title}
                layout
                className="project-card group overflow-hidden"
                initial={{ opacity: 0, y: 24, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 16, scale: 0.96 }}
                transition={{ duration: 0.35, delay: index * 0.05, ease: 'easeOut' }}
              >
                <div className={`h-1.5 bg-gradient-to-r ${project.accent}`} />
                <div className="p-7 md:p-8">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <span className="badge-chip">{project.category}</span>
                      <h3 className="mt-4 text-2xl font-semibold">{project.title}</h3>
                    </div>
                    <span className="rounded-full border border-white/10 bg-white/[0.08] px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-[var(--text-muted)]">
                      {project.status}
                    </span>
                  </div>

                  <p className="mt-6 text-sm leading-7 text-[var(--text-muted)] md:text-base">
                    {project.description}
                  </p>

                  <div className="mt-6 flex flex-wrap gap-3">
                    {project.tech.map((tech) => (
                      <span key={tech} className="skill-chip">
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="mt-8 flex flex-wrap gap-3">
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noreferrer"
                      className="btn-ghost"
                    >
                      <Github size={18} />
                      GitHub
                    </a>
                    {project.live ? (
                      <a
                        href={project.live}
                        target="_blank"
                        rel="noreferrer"
                        className="btn-primary"
                      >
                        <ExternalLink size={18} />
                        Live Demo
                      </a>
                    ) : (
                      <span className="disabled-chip">No public live demo</span>
                    )}
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;
