import { motion } from 'motion/react';
import { SectionLabel } from '../ui/SectionLabel';
import { Button } from '../ui/Button';
import { useNavigate } from 'react-router-dom';

const yogaBlocks = [
  { title: 'Hatha Yoga', subtitle: 'Physical Balance', bg: 'bg-sage/15', offset: 'mt-0' },
  { title: 'Pranayama', subtitle: 'Breath Control', bg: 'bg-gold/12', offset: 'mt-8' },
  { title: 'Meditation', subtitle: 'Inner Peace', bg: 'bg-terracotta/10', offset: '-mt-8' },
  { title: 'Restorative', subtitle: 'Deep Healing', bg: 'bg-forest/30', offset: 'mt-0' },
];

export const YogaSection = () => {
  const navigate = useNavigate();

  return (
    <section className="py-24 bg-forest relative overflow-hidden">
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_50%,rgba(143,175,110,0.2)_0%,transparent_60%)]" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="grid grid-cols-2 gap-6">
            {yogaBlocks.map((block, index) => (
              <motion.div
                key={block.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className={`${block.bg} ${block.offset} p-8 aspect-square flex flex-col justify-center items-center text-center border border-white/5`}
              >
                <h4 className="text-2xl font-display text-warm-white mb-2">{block.title}</h4>
                <p className="text-[10px] uppercase tracking-[0.3em] text-gold-pale">{block.subtitle}</p>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <SectionLabel className="text-gold-pale">Yoga & Meditation</SectionLabel>
            <h2 className="text-4xl md:text-5xl text-warm-white mb-8 leading-tight">
              Harmony of Mind <br />
              <span className="italic text-gold-pale">and Movement</span>
            </h2>
            <div className="space-y-6 text-warm-white/70 leading-relaxed text-lg font-light">
              <p>
                Complement your Ayurvedic healing with our specialized yoga and 
                meditation sessions. We believe that true wellness comes from 
                the integration of physical therapy and spiritual practice.
              </p>
              <p>
                Our classes are designed for all levels, focusing on gentle 
                movements, conscious breathing, and mental clarity to enhance 
                the benefits of your Ayurvedic treatments.
              </p>
            </div>
            <Button 
              variant="outline" 
              className="mt-10 border-gold-pale text-gold-pale hover:bg-gold-pale hover:text-forest"
              onClick={() => navigate('/yoga')}
            >
              Enquire About Yoga
            </Button>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
