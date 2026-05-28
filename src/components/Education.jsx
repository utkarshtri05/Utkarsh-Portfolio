import { motion } from 'framer-motion';
import { BookOpenText, Compass, GraduationCap, Laptop } from 'lucide-react';
import SectionHeading from './SectionHeading.jsx';
import { education } from '../data/portfolio.js';

const focusCards = [
  {
    title: 'Academic Foundation',
    description: 'Building strong software fundamentals while staying close to practical development work.',
    icon: GraduationCap,
  },
  {
    title: 'Technical Direction',
    description: 'Focused on Java, frontend engineering, APIs, and clean problem-solving patterns.',
    icon: BookOpenText,
  },
  {
    title: 'Career Preparation',
    description: 'Using projects and consistent practice to prepare for internships and placements.',
    icon: Compass,
  },
];

const Education = () => {
  return (
    <section id="education" className="section-shell">
      <div className="container-shell">
        <SectionHeading
          eyebrow="Education"
          title="Learning with"
          highlight="purpose"
          description="A project-driven academic path that combines classroom learning with practical development and recruiter-ready execution."
        />

        <div className="mt-14 grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
          <motion.article
            className="glass-panel-strong p-8 md:p-10"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
          >
            <div className="flex flex-wrap items-center gap-3">
              <span className="badge-chip">Currently pursuing</span>
              <span className="badge-chip">{education.location}</span>
            </div>

            <div className="mt-6 flex items-start gap-4">
              <div className="icon-shell">
                <Laptop size={22} />
              </div>
              <div>
                <p className="text-sm uppercase tracking-[0.24em] text-[var(--text-muted)]">
                  {education.period}
                </p>
                <h3 className="mt-2 text-2xl font-semibold md:text-3xl">{education.degree}</h3>
                <p className="mt-2 text-lg text-[var(--accent)]">{education.institution}</p>
              </div>
            </div>

            <p className="mt-8 max-w-2xl text-base leading-8 text-[var(--text-muted)] md:text-lg">
              {education.summary}
            </p>

            <div className="mt-8 space-y-4">
              {education.focusPoints.map((item) => (
                <div key={item} className="glass-subtle flex items-start gap-3 rounded-2xl p-4">
                  <span className="mt-1 h-2.5 w-2.5 rounded-full bg-[var(--accent)]" />
                  <p className="text-sm leading-7 text-[var(--text-muted)] md:text-base">{item}</p>
                </div>
              ))}
            </div>
          </motion.article>

          <div className="grid gap-6">
            {focusCards.map((card, index) => {
              const Icon = card.icon;

              return (
                <motion.article
                  key={card.title}
                  className="glass-panel p-6"
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.55, delay: index * 0.08, ease: 'easeOut' }}
                >
                  <div className="icon-shell">
                    <Icon size={20} />
                  </div>
                  <h3 className="mt-5 text-xl font-semibold">{card.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-[var(--text-muted)] md:text-base">
                    {card.description}
                  </p>
                </motion.article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;
