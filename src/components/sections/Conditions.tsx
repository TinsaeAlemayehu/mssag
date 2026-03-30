import { motion } from 'motion/react';
import { conditions } from '../../data/conditions';
import { SectionLabel } from '../ui/SectionLabel';

export const Conditions = () => {
  return (
    <section className="py-24 bg-forest relative overflow-hidden">
      {/* Radial Gradients */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_20%_30%,rgba(143,175,110,0.15)_0%,transparent_50%)]" />
        <div className="absolute bottom-0 right-0 w-full h-full bg-[radial-gradient(circle_at_80%_70%,rgba(184,134,11,0.1)_0%,transparent_50%)]" />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <SectionLabel className="text-gold-pale">What We Treat</SectionLabel>
          <h2 className="text-4xl md:text-5xl text-cream mb-6">Conditions We Address</h2>
          <p className="text-cream/60 font-light">
            Ayurveda offers effective solutions for a wide range of chronic and 
            acute health conditions through natural means.
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-4">
          {conditions.map((condition, index) => (
            <motion.div
              key={condition}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              whileHover={{ scale: 1.05, backgroundColor: 'rgba(184, 134, 11, 0.15)', color: '#EDD87A' }}
              className="px-6 py-3 border border-gold/35 text-cream/80 text-sm uppercase tracking-widest cursor-default transition-colors duration-300"
            >
              {condition}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
