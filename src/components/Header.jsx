import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Code2, Menu, X } from 'lucide-react';
import ThemeToggle from './ThemeToggle.jsx';
import { navItems, portfolio } from '../data/portfolio.js';

const Header = ({ theme, onToggleTheme }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('#home');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 12);
    };

    window.addEventListener('scroll', handleScroll);

    const sections = navItems
      .map((item) => document.querySelector(item.href))
      .filter(Boolean);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(`#${entry.target.id}`);
          }
        });
      },
      {
        rootMargin: '-45% 0px -45% 0px',
        threshold: 0.1,
      }
    );

    sections.forEach((section) => observer.observe(section));

    return () => {
      window.removeEventListener('scroll', handleScroll);
      observer.disconnect();
    };
  }, []);

  const headerClass = isScrolled ? 'py-3' : 'py-5';

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <nav className={`container-shell transition-all duration-300 ${headerClass}`}>
        <div className="glass-panel mx-auto max-w-6xl rounded-full px-4 py-3 sm:px-6">
          <div className="flex items-center justify-between gap-3">
            <a
              href="#home"
              className="flex items-center gap-3 rounded-full px-3 py-2 transition hover:bg-white/5"
              onClick={() => setIsMenuOpen(false)}
            >
              <span className="icon-shell h-10 w-10 rounded-full">
                <Code2 size={18} />
              </span>
              <span>
                <span className="block text-sm font-semibold uppercase tracking-[0.24em] text-[var(--text-muted)]">
                  Portfolio
                </span>
                <span className="display-font text-base font-bold sm:text-lg">{portfolio.name}</span>
              </span>
            </a>

            <div className="hidden items-center gap-2 lg:flex">
              {navItems.map((item) => {
                const isActive = activeSection === item.href;

                return (
                  <a
                    key={item.label}
                    href={item.href}
                    className={`nav-pill ${isActive ? 'nav-pill-active' : ''}`}
                  >
                    {item.label}
                  </a>
                );
              })}
            </div>

            <div className="flex items-center gap-2">
              <a href={portfolio.resume} download className="btn-secondary hidden sm:inline-flex">
                Resume
              </a>
              <ThemeToggle theme={theme} onToggle={onToggleTheme} />
              <button
                type="button"
                onClick={() => setIsMenuOpen((open) => !open)}
                className="icon-button lg:hidden"
                aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
                aria-expanded={isMenuOpen}
              >
                {isMenuOpen ? <X size={18} /> : <Menu size={18} />}
              </button>
            </div>
          </div>

          <AnimatePresence>
            {isMenuOpen ? (
              <motion.div
                className="overflow-hidden lg:hidden"
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.25, ease: 'easeOut' }}
              >
                <div className="mt-4 grid gap-2 border-t border-[var(--line)] pt-4">
                  {navItems.map((item) => (
                    <a
                      key={item.label}
                      href={item.href}
                      className={`nav-pill w-full justify-start ${
                        activeSection === item.href ? 'nav-pill-active' : ''
                      }`}
                      onClick={() => setIsMenuOpen(false)}
                    >
                      {item.label}
                    </a>
                  ))}
                  <a href={portfolio.resume} download className="btn-primary mt-2 w-full">
                    Download Resume
                  </a>
                </div>
              </motion.div>
            ) : null}
          </AnimatePresence>
        </div>
      </nav>
    </header>
  );
};

export default Header;
