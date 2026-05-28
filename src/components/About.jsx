import { motion } from 'framer-motion';
import { Braces, LayoutTemplate, Lightbulb, Workflow } from 'lucide-react';
import SectionHeading from './SectionHeading.jsx';
import { focusAreas, portfolio } from '../data/portfolio.js';

const icons = [LayoutTemplate, Braces, Workflow, Lightbulb];

const About = () => {
  return (
    <section id="about" className="section-shell">
      <div className="container-shell">
        <SectionHeading
          eyebrow="About me"
          title="A confident"
          highlight="builder's profile"
          description="A recruiter-friendly introduction shaped around your academic path, technical focus, and the kind of products you enjoy building."
        />

        <div className="mt-14 grid gap-6 lg:grid-cols-[1fr_1fr]">
          <motion.article
            className="glass-panel-strong p-8 md:p-10"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
          >
            <div className="flex flex-wrap gap-3">
              <span className="badge-chip">B.Tech student from AKTU</span>
              <span className="badge-chip">Passionate about real-world problem solving</span>
            </div>

            <div className="mt-8 space-y-6">
              {portfolio.about.map((paragraph) => (
                <p
                  key={paragraph}
                  className="text-base leading-8 text-[var(--text-muted)] md:text-lg"
                >
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {[
                'Strong interest in web development and product quality',
                'Comfortable with Java, OOPs, and structured problem solving',
                'Focused on projects that feel practical and recruiter-ready',
                'Motivated to grow through internships, placements, and collaboration',
              ].map((item) => (
                <div key={item} className="glass-subtle rounded-2xl p-4 text-sm leading-7 text-[var(--text-muted)]">
                  {item}
                </div>
              ))}
            </div>
          </motion.article>

          <div className="grid gap-6">
            {focusAreas.map((item, index) => {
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
      </div>
    </section>
  );
};

export default About;
