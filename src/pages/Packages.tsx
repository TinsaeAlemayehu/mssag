import { motion } from 'motion/react';
import { packages } from '../data/packages';
import { SectionLabel } from '../components/ui/SectionLabel';
import { Button } from '../components/ui/Button';
import { Check } from 'lucide-react';

export default function PackagesPage() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="pt-32 pb-24 bg-warm-white"
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <SectionLabel>Wellness Programs</SectionLabel>
          <h1 className="text-5xl md:text-6xl mb-6">Our Packages</h1>
          <p className="text-ink/60 max-w-2xl mx-auto font-light">
            Carefully curated Ayurvedic programs designed to address specific health 
            goals through a combination of therapies, diet, and lifestyle guidance.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {packages.map((pkg, index) => (
            <motion.div
              key={pkg.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-cream p-10 border-t-4 border-gold flex flex-col h-full"
            >
              <div className="flex justify-between items-start mb-6">
                <div>
                  <h3 className="text-3xl font-display mb-2">{pkg.title}</h3>
                  <span className="text-xs uppercase tracking-widest text-gold font-semibold">
                    Duration: {pkg.duration}
                  </span>
                </div>
                <div className="text-xl font-display text-gold">{pkg.price}</div>
              </div>

              <p className="text-ink/70 font-light mb-8 leading-relaxed">
                {pkg.description}
              </p>

              <ul className="space-y-4 mb-10 flex-grow">
                {pkg.features.map((feature) => (
                  <li key={feature} className="flex gap-3 items-center text-sm text-ink/80">
                    <Check size={16} className="text-gold shrink-0" />
                    {feature}
                  </li>
                ))}
              </ul>

              <Button onClick={() => document.getElementById('booking')?.scrollIntoView({ behavior: 'smooth' })}>
                Book This Package
              </Button>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
