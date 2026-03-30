import { motion } from 'motion/react';
import { Button } from '../ui/Button';
import { SectionLabel } from '../ui/SectionLabel';
import { useNavigate } from 'react-router-dom';

export const PromoBanner = () => {
  const navigate = useNavigate();

  return (
    <section className="relative py-20 overflow-hidden bg-[linear-gradient(135deg,#5C3D1E_0%,#8B4513_50%,#C4622D_100%)]">
      {/* Grid Pattern */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none">
        <svg width="100%" height="100%">
          <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M 40 0 L 0 0 0 40" fill="none" stroke="white" strokeWidth="1"/>
          </pattern>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-6 text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <SectionLabel className="text-gold-pale">Limited Time Offers</SectionLabel>
          <h2 className="text-4xl md:text-5xl text-warm-white mb-6">Dalma Promotions</h2>
          <p className="text-warm-white/80 max-w-2xl mx-auto mb-10 font-light text-lg">
            Experience our premium wellness packages at special rates. 
            Invest in your health with our seasonal offers.
          </p>
          <Button 
            variant="outline" 
            className="border-warm-white text-warm-white hover:bg-warm-white hover:text-bark"
            onClick={() => navigate('/promotions')}
          >
            View Active Promotions
          </Button>
        </motion.div>
      </div>
    </section>
  );
};
