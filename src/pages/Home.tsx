import { Hero } from '../components/sections/Hero';
import { Welcome } from '../components/sections/Welcome';
import { Treatments } from '../components/sections/Treatments';
import { Conditions } from '../components/sections/Conditions';
import { PromoBanner } from '../components/sections/PromoBanner';
import { BookingForm } from '../components/sections/BookingForm';
import { Testimonials } from '../components/sections/Testimonials';
import { YogaSection } from '../components/sections/YogaSection';
import { About } from '../components/sections/About';
import { motion } from 'motion/react';

export default function HomePage() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      <Hero />
      <Welcome />
      <Treatments />
      <Conditions />
      <PromoBanner />
      <BookingForm />
      <Testimonials />
      <YogaSection />
      <About />
    </motion.div>
  );
}
