import { motion } from 'framer-motion';

const SectionHeading = ({
  eyebrow,
  title,
  highlight,
  description,
  align = 'center',
}) => {
  const alignmentClass =
    align === 'left' ? 'items-start text-left' : 'mx-auto items-center text-center';

  return (
    <motion.div
      className={`flex max-w-3xl flex-col ${alignmentClass}`}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.35 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
    >
      <span className="eyebrow">{eyebrow}</span>
      <h2 className="mt-6 text-3xl font-bold leading-tight md:text-5xl">
        {title}{' '}
        {highlight ? <span className="text-gradient">{highlight}</span> : null}
      </h2>
      {description ? (
        <p className="mt-5 max-w-2xl text-base leading-8 text-[var(--text-muted)] md:text-lg">
          {description}
        </p>
      ) : null}
    </motion.div>
  );
};

export default SectionHeading;
