import { ArrowUp, Github, Linkedin, Mail } from 'lucide-react';
import { footerLinks, navItems, portfolio } from '../data/portfolio.js';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="section-shell pb-12 pt-8">
      <div className="container-shell">
        <div className="glass-panel-strong p-8 md:p-10">
          <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
            <div>
              <span className="eyebrow">Footer</span>
              <h2 className="display-font mt-6 text-3xl font-bold md:text-4xl">{portfolio.name}</h2>
              <p className="mt-4 max-w-2xl text-base leading-8 text-[var(--text-muted)]">
                Full Stack Developer, Java Developer, and Frontend Developer crafting smooth user
                experiences with a clean, recruiter-friendly presentation.
              </p>

              <div className="mt-6 flex flex-wrap gap-3">
                <a href={portfolio.github} target="_blank" rel="noreferrer" className="social-button">
                  <Github size={18} />
                  GitHub
                </a>
                <a href={portfolio.linkedin} target="_blank" rel="noreferrer" className="social-button">
                  <Linkedin size={18} />
                  LinkedIn
                </a>
                <a href={`mailto:${portfolio.email}`} className="social-button">
                  <Mail size={18} />
                  Email
                </a>
              </div>
            </div>

            <div className="grid gap-6 sm:grid-cols-2">
              <div>
                <h3 className="text-sm font-semibold uppercase tracking-[0.24em] text-[var(--text-muted)]">
                  Navigation
                </h3>
                <div className="mt-4 grid gap-3">
                  {navItems.map((item) => (
                    <a key={item.label} href={item.href} className="text-sm text-[var(--text-muted)] transition hover:text-[var(--text)]">
                      {item.label}
                    </a>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-sm font-semibold uppercase tracking-[0.24em] text-[var(--text-muted)]">
                  Quick links
                </h3>
                <div className="mt-4 grid gap-3">
                  {footerLinks.map((item) => (
                    <a
                      key={item.label}
                      href={item.href}
                      target={item.href.startsWith('http') ? '_blank' : undefined}
                      rel={item.href.startsWith('http') ? 'noreferrer' : undefined}
                      className="text-sm text-[var(--text-muted)] transition hover:text-[var(--text)]"
                    >
                      {item.label}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="mt-10 flex flex-col gap-4 border-t border-[var(--line)] pt-6 text-sm text-[var(--text-muted)] sm:flex-row sm:items-center sm:justify-between">
            <p>
              Copyright {new Date().getFullYear()} {portfolio.name}. Designed for internships,
              placements, and real opportunities.
            </p>
            <button type="button" onClick={scrollToTop} className="btn-ghost w-fit">
              <ArrowUp size={18} />
              Back to top
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
