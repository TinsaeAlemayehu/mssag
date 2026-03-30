import { motion } from 'motion/react';
import { SectionLabel } from '../ui/SectionLabel';
import { Button } from '../ui/Button';
import { useNavigate } from 'react-router-dom';

const highlights = [
  { title: 'Qualified Physicians', desc: 'Expert doctors from Kerala with decades of experience.' },
  { title: 'Authentic Medicines', desc: 'Pure herbal formulations prepared traditionally.' },
  { title: 'Holistic Approach', desc: 'Treating the root cause for long-term wellness.' },
  { title: 'Personalised Care', desc: 'Customized treatment plans for every individual.' },
];

export const About = () => {
  const navigate = useNavigate();

  return (
    <section className="py-24 bg-warm-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <SectionLabel>Our Story</SectionLabel>
            <h2 className="text-4xl md:text-5xl mb-8 leading-tight">
              A Legacy of Healing <br />
              <span className="italic text-gold">Since 2001</span>
            </h2>
            <div className="space-y-6 text-ink/70 leading-relaxed text-lg font-light mb-10">
              <p>
                Dalma Ayurvedic was founded with a vision to bring authentic 
                Kerala Ayurvedic healthcare to the UAE. Over the years, we have 
                grown into a premier wellness destination in Sharjah, known for 
                our commitment to traditional values and clinical excellence.
              </p>
              <p>
                Our mission is to empower individuals to take charge of their 
                health through the ancient wisdom of Ayurveda, combined with 
                compassionate care and modern standards of hygiene and comfort.
              </p>
            </div>
            <Button onClick={() => navigate('/contact')}>Get in Touch</Button>
          </motion.div>

          <div className="grid gap-8">
            {highlights.map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="flex gap-6 items-start group"
              >
                <div className="w-3 h-3 rounded-full bg-gold mt-2 group-hover:scale-150 transition-transform duration-300" />
                <div>
                  <h4 className="text-xl font-display mb-2 group-hover:text-gold transition-colors duration-300">{item.title}</h4>
                  <p className="text-ink/60 text-sm font-light leading-relaxed">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
