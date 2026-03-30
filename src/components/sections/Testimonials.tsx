import { motion } from 'motion/react';
import { testimonials } from '../../data/testimonials';
import { SectionLabel } from '../ui/SectionLabel';
import { Star } from 'lucide-react';

const TestimonialCard = ({ testimonial, index, ...props }: any) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.2 }}
      className="bg-warm-white p-10 border-t-2 border-gold relative flex flex-col h-full"
    >
      <div className="absolute top-6 right-10 text-8xl font-display text-gold/10 select-none pointer-events-none">
        &ldquo;
      </div>

      <div className="flex gap-1 mb-6">
        {[...Array(testimonial.rating)].map((_, i) => (
          <Star key={i} size={14} className="fill-gold text-gold" />
        ))}
      </div>

      <p className="text-xl font-display italic text-ink/80 leading-relaxed mb-8 flex-grow">
        {testimonial.quote}
      </p>

      <div className="flex items-center gap-4">
        <div className="w-12 h-12 rounded-full bg-forest flex items-center justify-center text-gold font-semibold text-sm">
          {testimonial.initials}
        </div>
        <div>
          <div className="font-semibold text-sm uppercase tracking-widest">{testimonial.author}</div>
          <div className="text-[10px] text-ink/40 uppercase tracking-widest">Verified Patient</div>
        </div>
      </div>
    </motion.div>
  );
};

export const Testimonials = () => {
  return (
    <section className="py-24 bg-cream">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <SectionLabel>Testimonials</SectionLabel>
          <h2 className="text-4xl md:text-5xl">What Our Patients Say</h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <TestimonialCard key={testimonial.id} testimonial={testimonial} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};
