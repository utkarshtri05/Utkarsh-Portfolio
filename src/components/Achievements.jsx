import { motion } from 'framer-motion';
import { Award, Code2, Github, Sparkles } from 'lucide-react';
import SectionHeading from './SectionHeading.jsx';
import { achievementItems } from '../data/portfolio.js';

const icons = [Award, Github, Code2, Sparkles];

const Achievements = () => {
  return (
    <section id="achievements" className="section-shell">
      <div className="container-shell">
        <SectionHeading
          eyebrow="Achievements"
          title="Signals of"
          highlight="growth"
          description="A shortlist of experiences that reflect consistency, initiative, and a project-first approach to learning."
        />

        <div className="mt-14 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {achievementItems.map((item, index) => {
            const Icon = icons[index % icons.length];

            return (
              <motion.article
                key={item.title}
                className="glass-panel group p-6"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.55, delay: index * 0.08, ease: 'easeOut' }}
              >
                <div className="icon-shell transition duration-300 group-hover:scale-105">
                  <Icon size={20} />
                </div>
                <h3 className="mt-5 text-xl font-semibold">{item.title}</h3>
                <p className="mt-3 text-sm leading-7 text-[var(--text-muted)] md:text-base">
                  {item.description}
                </p>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Achievements;
