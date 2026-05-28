import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Check,
  Copy,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import SectionHeading from './SectionHeading.jsx';
import { portfolio } from '../data/portfolio.js';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [statusMessage, setStatusMessage] = useState('');
  const [copied, setCopied] = useState('');

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const subject = encodeURIComponent(formData.subject);
    const body = encodeURIComponent(
      `Hi Utkarsh,\n\n${formData.message}\n\nFrom:\n${formData.name}\n${formData.email}`
    );

    window.location.href = `mailto:${portfolio.email}?subject=${subject}&body=${body}`;
    setStatusMessage('Your default email app should now open with a prefilled draft.');
    setFormData({
      name: '',
      email: '',
      subject: '',
      message: '',
    });
  };

  const handleCopy = async (label, value) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(label);
      window.setTimeout(() => setCopied(''), 1600);
    } catch {
      setStatusMessage(`Unable to copy ${label.toLowerCase()} automatically on this browser.`);
    }
  };

  return (
    <section id="contact" className="section-shell">
      <div className="container-shell">
        <SectionHeading
          eyebrow="Contact"
          title="Let's build"
          highlight="something worthwhile"
          description="A simple, recruiter-friendly way to connect for internships, collaborations, or conversations around product development and Java-based problem solving."
        />

        <div className="mt-14 grid gap-6 lg:grid-cols-[0.92fr_1.08fr]">
          <motion.div
            className="glass-panel-strong p-8 md:p-10"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
          >
            <h3 className="text-2xl font-semibold md:text-3xl">Contact details</h3>
            <p className="mt-4 text-base leading-8 text-[var(--text-muted)]">
              Reach out directly or use the form to open a ready-to-send email draft. I am open to
              internship opportunities, placement discussions, and project collaboration.
            </p>

            <div className="mt-8 space-y-4">
              {[
                {
                  icon: Mail,
                  label: 'Email',
                  value: portfolio.email,
                  href: `mailto:${portfolio.email}`,
                  accent: 'text-cyan-300',
                },
                {
                  icon: Phone,
                  label: 'Phone',
                  value: portfolio.phone,
                  href: `tel:${portfolio.phone.replace(/\s+/g, '')}`,
                  accent: 'text-emerald-300',
                },
                {
                  icon: MapPin,
                  label: 'Location',
                  value: portfolio.location,
                  href: '#contact',
                  accent: 'text-orange-300',
                },
              ].map((item) => {
                const Icon = item.icon;

                return (
                  <div key={item.label} className="glass-subtle rounded-2xl p-5">
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-start gap-4">
                        <div className="icon-shell">
                          <Icon className={item.accent} size={18} />
                        </div>
                        <div>
                          <p className="text-sm uppercase tracking-[0.22em] text-[var(--text-muted)]">
                            {item.label}
                          </p>
                          {item.href.startsWith('#') ? (
                            <p className="mt-2 text-base text-[var(--text)]">{item.value}</p>
                          ) : (
                            <a href={item.href} className="mt-2 block text-base text-[var(--text)] hover:text-[var(--accent)]">
                              {item.value}
                            </a>
                          )}
                        </div>
                      </div>
                      {item.label !== 'Location' ? (
                        <button
                          type="button"
                          className="icon-button"
                          onClick={() => handleCopy(item.label, item.value)}
                          aria-label={`Copy ${item.label}`}
                        >
                          {copied === item.label ? <Check size={16} /> : <Copy size={16} />}
                        </button>
                      ) : null}
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <a href={portfolio.github} target="_blank" rel="noreferrer" className="social-button">
                <Github size={18} />
                GitHub
              </a>
              <a href={portfolio.linkedin} target="_blank" rel="noreferrer" className="social-button">
                <Linkedin size={18} />
                LinkedIn
              </a>
            </div>

            {statusMessage ? (
              <p className="mt-6 text-sm leading-7 text-[var(--text-muted)]">{statusMessage}</p>
            ) : null}
          </motion.div>

          <motion.div
            className="glass-panel p-8 md:p-10"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, delay: 0.08, ease: 'easeOut' }}
          >
            <h3 className="text-2xl font-semibold md:text-3xl">Start a conversation</h3>
            <p className="mt-4 text-base leading-8 text-[var(--text-muted)]">
              This form opens your default email client with the details already prepared.
            </p>

            <form onSubmit={handleSubmit} className="mt-8 space-y-5">
              <div className="grid gap-5 md:grid-cols-2">
                <label className="field-shell">
                  <span className="field-label">Your name</span>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="field-input"
                    placeholder="Enter your name"
                  />
                </label>

                <label className="field-shell">
                  <span className="field-label">Your email</span>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="field-input"
                    placeholder="Enter your email"
                  />
                </label>
              </div>

              <label className="field-shell">
                <span className="field-label">Subject</span>
                <input
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  className="field-input"
                  placeholder="Internship opportunity, project idea, or quick hello"
                />
              </label>

              <label className="field-shell">
                <span className="field-label">Message</span>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows="6"
                  className="field-input min-h-[160px] resize-none"
                  placeholder="Share the opportunity, your idea, or what you would like to discuss."
                />
              </label>

              <button type="submit" className="btn-primary w-full sm:w-auto">
                <Send size={18} />
                Compose email
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
