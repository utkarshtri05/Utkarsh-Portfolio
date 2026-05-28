import { motion } from 'framer-motion';

const particles = Array.from({ length: 18 }, (_, index) => ({
  id: index,
  size: 6 + (index % 5) * 4,
  left: `${4 + ((index * 13) % 92)}%`,
  top: `${6 + ((index * 17) % 84)}%`,
  duration: 8 + (index % 6),
  delay: index * 0.35,
}));

const AnimatedBackground = () => {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden" aria-hidden="true">
      <div className="grid-overlay absolute inset-0 opacity-80" />
      <div className="absolute inset-x-0 top-0 h-80 bg-[radial-gradient(circle_at_top,rgba(87,199,255,0.2),transparent_60%)]" />
      <div className="absolute inset-y-0 right-0 w-80 bg-[radial-gradient(circle_at_center,rgba(255,122,90,0.12),transparent_60%)]" />

      <motion.div
        className="absolute left-[8%] top-[16%] h-52 w-52 rounded-full bg-cyan-400/20 blur-3xl"
        animate={{ x: [-20, 20, -10], y: [0, 24, -12] }}
        transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute bottom-[10%] right-[8%] h-72 w-72 rounded-full bg-fuchsia-400/[0.16] blur-3xl"
        animate={{ x: [24, -24, 10], y: [10, -20, 14] }}
        transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut' }}
      />

      {particles.map((particle) => (
        <motion.span
          key={particle.id}
          className="absolute rounded-full bg-white/50"
          style={{
            left: particle.left,
            top: particle.top,
            width: `${particle.size}px`,
            height: `${particle.size}px`,
          }}
          animate={{
            y: [0, -20, 0],
            x: [0, 8, -6, 0],
            opacity: [0.14, 0.45, 0.18],
            scale: [1, 1.25, 1],
          }}
          transition={{
            duration: particle.duration,
            delay: particle.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      ))}
    </div>
  );
};

export default AnimatedBackground;
