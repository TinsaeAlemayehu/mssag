import { motion } from 'motion/react';
import { treatments, Treatment } from '../../data/treatments';
import { SectionLabel } from '../ui/SectionLabel';
import * as Icons from 'lucide-react';

const TreatmentCard = ({ treatment, index, ...props }: any) => {
  // @ts-ignore
  const Icon = Icons[treatment.icon] || Icons.Activity;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      whileHover={{ y: -4 }}
      className="bg-warm-white p-8 relative group cursor-default"
    >
      <div className="absolute top-4 right-6 text-6xl font-display text-ink/5 font-bold select-none">
        0{index + 1}
      </div>
      
      <div className="w-12 h-12 bg-gold/10 flex items-center justify-center mb-6 text-gold group-hover:bg-gold group-hover:text-white transition-colors duration-300">
        <Icon size={24} />
      </div>

      <h3 className="text-2xl font-display mb-4 group-hover:text-gold transition-colors duration-300">
        {treatment.name}
      </h3>
      
      <p className="text-ink/60 font-light leading-relaxed text-sm">
        {treatment.description}
      </p>

      <div className="absolute bottom-0 left-0 w-full h-[2px] bg-gold scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
    </motion.div>
  );
};

export const Treatments = () => {
  return (
    <section className="py-24 bg-cream">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <SectionLabel className="justify-center">Our Services</SectionLabel>
          <h2 className="text-4xl md:text-5xl mb-6">Traditional Healing Therapies</h2>
          <p className="text-ink/60 font-light">
            Discover our range of authentic Ayurvedic treatments, each tailored to 
            restore balance and promote natural healing.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {treatments.map((treatment, index) => (
            <TreatmentCard key={treatment.id} treatment={treatment} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};
