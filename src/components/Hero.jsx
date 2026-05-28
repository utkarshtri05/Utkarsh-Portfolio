import { motion } from 'framer-motion';
import {
  ArrowDownRight,
  Download,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
} from 'lucide-react';
import { heroStats, portfolio } from '../data/portfolio.js';
import { useTypewriter } from '../hooks/useTypewriter.js';

const Hero = () => {
  const typedRole = useTypewriter(portfolio.heroRoles);

  return (
    <section id="home" className="section-shell flex min-h-screen items-center pt-28 md:pt-32">
      <div className="container-shell">
        <div className="grid items-center gap-10 lg:grid-cols-[1.08fr_0.92fr] lg:gap-14">
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
          >
            <span className="eyebrow">Open for internships and placements</span>
            <h1 className="display-font mt-7 max-w-4xl text-4xl font-bold leading-tight sm:text-5xl lg:text-7xl">
              Utkarsh Tripathi builds polished digital experiences with code and clarity.
            </h1>

            <p className="mt-6 text-xl font-semibold text-[var(--text-muted)] md:text-3xl">
              <span className="text-[var(--text)]">I am a </span>
              <span className="text-gradient">{typedRole}</span>
              <span className="typing-caret" />
            </p>

            <p className="mt-6 max-w-2xl text-base leading-8 text-[var(--text-muted)] md:text-lg">
              {portfolio.heroSummary}
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <a href={portfolio.resume} download className="btn-primary">
                <Download size={18} />
                Download Resume
              </a>
              <a href="#projects" className="btn-secondary">
                View Projects
              </a>
              <a href="#contact" className="btn-ghost">
                Let&apos;s Connect
              </a>
            </div>

            <div className="mt-8 flex flex-wrap gap-3 text-sm text-[var(--text-muted)]">
              <span className="badge-chip">
                <MapPin size={14} />
                {portfolio.location}
              </span>
              <span className="badge-chip">{portfolio.availability}</span>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={portfolio.github}
                target="_blank"
                rel="noreferrer"
                className="social-button"
                aria-label="Visit GitHub profile"
              >
                <Github size={18} />
                GitHub
              </a>
              <a
                href={portfolio.linkedin}
                target="_blank"
                rel="noreferrer"
                className="social-button"
                aria-label="Visit LinkedIn profile"
              >
                <Linkedin size={18} />
                LinkedIn
              </a>
              <a href={`mailto:${portfolio.email}`} className="social-button" aria-label="Send email">
                <Mail size={18} />
                Email
              </a>
              <a href={`tel:${portfolio.phone.replace(/\s+/g, '')}`} className="social-button">
                <Phone size={18} />
                Call
              </a>
            </div>

            <div className="mt-10 grid gap-4 sm:grid-cols-3">
              {heroStats.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  className="glass-panel p-5"
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.55, delay: 0.18 + index * 0.08, ease: 'easeOut' }}
                >
                  <p className="display-font text-3xl font-bold text-[var(--text)]">{stat.value}</p>
                  <p className="mt-2 text-sm text-[var(--text-muted)]">{stat.label}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            className="relative"
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.12, ease: 'easeOut' }}
          >
            <div className="glass-panel-strong relative overflow-hidden p-8 md:p-10">
              <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-r from-cyan-400/20 via-transparent to-orange-400/20" />
              <div className="relative flex flex-col gap-8">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-sm uppercase tracking-[0.24em] text-[var(--text-muted)]">
                      Personal brand
                    </p>
                    <h2 className="mt-3 text-2xl font-semibold md:text-3xl">{portfolio.role}</h2>
                  </div>
                  <div className="inline-flex rounded-full border border-white/10 bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.24em] text-[var(--accent)]">
                    Premium profile
                  </div>
                </div>

                <div className="relative mx-auto flex h-52 w-52 items-center justify-center rounded-[2rem] border border-white/[0.12] bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.22),transparent_60%),linear-gradient(180deg,rgba(255,255,255,0.12),rgba(255,255,255,0.04))] shadow-[0_22px_45px_rgba(0,0,0,0.22)]">
                  <div className="absolute inset-4 rounded-[1.6rem] border border-white/[0.12]" />
                  <div className="hero-orbit absolute inset-0 rounded-[2rem]" />
                  <div className="display-font text-6xl font-bold text-gradient">{portfolio.initials}</div>
                </div>

                <div className="grid gap-4">
                  {[
                    'React interfaces with smooth motion and modern layout systems',
                    'Java and OOP fundamentals for structured, maintainable logic',
                    'Project work designed to impress recruiters and hiring teams',
                  ].map((item) => (
                    <div key={item} className="glass-subtle flex items-start gap-3 rounded-2xl p-4">
                      <span className="mt-1 inline-flex h-8 w-8 items-center justify-center rounded-full bg-cyan-400/[0.15] text-[var(--accent)]">
                        <ArrowDownRight size={16} />
                      </span>
                      <p className="text-sm leading-7 text-[var(--text-muted)] md:text-base">{item}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <motion.div
              className="floating-badge left-0 top-10"
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
            >
              Java + OOP
            </motion.div>
            <motion.div
              className="floating-badge bottom-16 right-2"
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 6.2, repeat: Infinity, ease: 'easeInOut' }}
            >
              Responsive UI
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
