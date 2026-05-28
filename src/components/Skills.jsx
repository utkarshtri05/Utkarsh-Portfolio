import { motion } from 'framer-motion';
import { Braces, Palette, Rocket, Wrench } from 'lucide-react';
import SectionHeading from './SectionHeading.jsx';
import { skillGroups, skillHighlights } from '../data/portfolio.js';

const icons = [Palette, Braces, Wrench];

const Skills = () => {
  return (
    <section id="skills" className="section-shell">
      <div className="container-shell">
        <SectionHeading
          eyebrow="Skills"
          title="Built for"
          highlight="modern development"
          description="A balanced stack of frontend craft, Java fundamentals, and practical tooling that supports real project delivery."
        />

        <div className="mt-14 grid gap-6 lg:grid-cols-[1fr_1fr_0.85fr]">
          {skillGroups.map((group, index) => {
            const Icon = icons[index % icons.length];

            return (
              <motion.article
                key={group.title}
                className="glass-panel group p-7"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.55, delay: index * 0.08, ease: 'easeOut' }}
              >
                <div className="icon-shell transition duration-300 group-hover:scale-105">
                  <Icon size={20} />
                </div>
                <h3 className="mt-5 text-2xl font-semibold">{group.title}</h3>
                <p className="mt-3 text-sm leading-7 text-[var(--text-muted)] md:text-base">
                  {group.description}
                </p>

                <div className="mt-6 flex flex-wrap gap-3">
                  {group.skills.map((skill) => (
                    <span key={skill} className="skill-chip">
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.article>
            );
          })}

          <motion.aside
            className="glass-panel-strong p-7"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, delay: 0.18, ease: 'easeOut' }}
          >
            <div className="icon-shell">
              <Rocket size={20} />
            </div>
            <h3 className="mt-5 text-2xl font-semibold">Strengths recruiters can scan fast</h3>
            <p className="mt-3 text-sm leading-7 text-[var(--text-muted)] md:text-base">
              The portfolio focuses on practical strengths, readable presentation, and the kind of
              work that is easy to evaluate during internships and placement screening.
            </p>

            <div className="mt-6 space-y-3">
              {skillHighlights.map((highlight) => (
                <div key={highlight} className="glass-subtle rounded-2xl p-4">
                  <p className="text-sm leading-7 text-[var(--text-muted)] md:text-base">{highlight}</p>
                </div>
              ))}
            </div>
          </motion.aside>
        </div>
      </div>
    </section>
  );
};

export default Skills;
