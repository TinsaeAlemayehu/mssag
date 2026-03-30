import { motion } from 'motion/react';
import { SectionLabel } from '../ui/SectionLabel';
import { Button } from '../ui/Button';
import { useNavigate } from 'react-router-dom';

export const Welcome = () => {
  const navigate = useNavigate();

  return (
    <section className="py-24 bg-warm-white relative overflow-hidden">
      {/* Watermark */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[20vw] font-display text-ink opacity-[0.03] pointer-events-none select-none">
        आयुर्वेद
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <SectionLabel>Welcome to Dalma</SectionLabel>
            <h2 className="text-4xl md:text-5xl mb-8 leading-tight">
              Authentic Healing for <br />
              <span className="italic text-gold">Body, Mind & Soul</span>
            </h2>
            <div className="space-y-6 text-ink/70 leading-relaxed text-lg font-light">
              <p>
                At Dalma Ayurvedic, we bring the time-honored traditions of Kerala's 
                Ayurvedic wisdom to the vibrant community of Sharjah. Our sanctuary 
                is dedicated to providing holistic healthcare that addresses the root 
                cause of ailments rather than just symptoms.
              </p>
              <p>
                With a team of highly qualified physicians and experienced therapists, 
                we offer personalized treatments using authentic herbal medicines and 
                traditional techniques passed down through generations.
              </p>
            </div>
            <Button variant="outline" className="mt-10" onClick={() => navigate('/packages')}>
              Explore Treatments
            </Button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="bg-forest p-12 relative overflow-hidden"
          >
            {/* Decorative Circles */}
            <div className="absolute -top-10 -right-10 w-40 h-40 border border-gold/20 rounded-full" />
            <div className="absolute -top-16 -right-16 w-40 h-40 border border-gold/10 rounded-full" />

            <h3 className="text-3xl text-warm-white mb-6 font-display">Our Legacy of Care</h3>
            <p className="text-warm-white/70 mb-12 font-light leading-relaxed">
              For over two decades, we have been a trusted name in Ayurvedic wellness, 
              helping thousands of patients reclaim their health and vitality through 
              natural, side-effect-free therapies.
            </p>

            <div className="grid grid-cols-3 gap-4 border-t border-warm-white/10 pt-12">
              <div className="text-center">
                <div className="text-3xl text-gold font-display mb-1">25+</div>
                <div className="text-[10px] uppercase tracking-widest text-warm-white/50">Years</div>
              </div>
              <div className="text-center border-x border-warm-white/10">
                <div className="text-3xl text-gold font-display mb-1">15+</div>
                <div className="text-[10px] uppercase tracking-widest text-warm-white/50">Treatments</div>
              </div>
              <div className="text-center">
                <div className="text-3xl text-gold font-display mb-1">5000+</div>
                <div className="text-[10px] uppercase tracking-widest text-warm-white/50">Patients</div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
