import { motion } from 'motion/react';
import { Button } from '../ui/Button';
import { useNavigate } from 'react-router-dom';

export const Hero = () => {
  const navigate = useNavigate();

  return (
    <section className="relative h-screen w-full bg-forest overflow-hidden flex items-center">
      {/* Background Patterns */}
      <div className="absolute inset-0 opacity-20 pointer-events-none">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(61,107,43,0.4)_0%,transparent_70%)]" />
        <svg width="100%" height="100%" className="absolute inset-0">
          <pattern
            id="diagonalLines"
            width="40"
            height="40"
            patternUnits="userSpaceOnUse"
            patternTransform="rotate(45)"
          >
            <line x1="0" y1="0" x2="0" y2="40" stroke="white" strokeWidth="1" />
          </pattern>
          <rect width="100%" height="100%" fill="url(#diagonalLines)" />
        </svg>
      </div>

      {/* Animated Mandala */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
        className="absolute -right-64 top-1/2 -translate-y-1/2 w-[800px] h-[800px] opacity-10 pointer-events-none"
      >
        <svg viewBox="0 0 200 200" fill="none" stroke="white" strokeWidth="0.5">
          <circle cx="100" cy="100" r="90" />
          <circle cx="100" cy="100" r="70" />
          <circle cx="100" cy="100" r="50" />
          {[...Array(12)].map((_, i) => (
            <path
              key={i}
              d="M100 10 L100 190"
              transform={`rotate(${i * 15} 100 100)`}
            />
          ))}
          {[...Array(24)].map((_, i) => (
            <circle
              key={i}
              cx="100"
              cy="20"
              r="2"
              transform={`rotate(${i * 15} 100 100)`}
            />
          ))}
        </svg>
      </motion.div>

      <div className="max-w-7xl mx-auto px-6 w-full relative z-10">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={{
            hidden: { opacity: 0 },
            visible: {
              opacity: 1,
              transition: { staggerChildren: 0.2 }
            }
          }}
          className="max-w-2xl"
        >
          <motion.div
            variants={{ hidden: { opacity: 0, x: -20 }, visible: { opacity: 1, x: 0 } }}
            className="inline-block border border-gold/50 px-4 py-1 mb-6"
          >
            <span className="text-gold-pale text-xs uppercase tracking-[0.3em] font-semibold">
              Traditional Kerala · Est. Sharjah, UAE
            </span>
          </motion.div>

          <motion.h1
            variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}
            className="text-5xl md:text-7xl text-warm-white font-display leading-tight mb-8"
          >
            Feeling The Life In A <br />
            <span className="italic font-light">Different Way</span>
          </motion.h1>

          <motion.p
            variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}
            className="text-warm-white/80 text-lg mb-10 leading-relaxed font-light"
          >
            Experience the ancient wisdom of Ayurveda in the heart of Sharjah. 
            Our authentic Kerala treatments are designed to restore balance, 
            vitality, and inner peace to your modern life.
          </motion.p>

          <motion.div
            variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}
            className="flex flex-wrap gap-4"
          >
            <Button onClick={() => document.getElementById('booking')?.scrollIntoView({ behavior: 'smooth' })}>
              Book a Treatment
            </Button>
            <Button variant="outline" className="border-warm-white text-warm-white hover:bg-warm-white hover:text-forest" onClick={() => navigate('/about')}>
              Discover More
            </Button>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4"
      >
        <span className="text-gold-pale text-[10px] uppercase tracking-[0.4em] rotate-90 mb-8">Scroll</span>
        <div className="w-[1px] h-16 bg-gradient-to-b from-gold to-transparent relative overflow-hidden">
          <motion.div
            animate={{ y: [0, 64] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-0 left-0 w-full h-1/2 bg-white"
          />
        </div>
      </motion.div>
    </section>
  );
};
