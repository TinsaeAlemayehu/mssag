import { motion } from 'motion/react';
import { SectionLabel } from '../components/ui/SectionLabel';
import { BookingForm } from '../components/sections/BookingForm';
import { Phone, Mail, MapPin, Clock } from 'lucide-react';

export default function ContactPage() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="pt-32 pb-24 bg-warm-white"
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <SectionLabel>Get In Touch</SectionLabel>
          <h1 className="text-5xl md:text-6xl mb-6">Contact Us</h1>
          <p className="text-ink/60 max-w-2xl mx-auto font-light">
            Have questions about our treatments or want to book a consultation? 
            Reach out to us through any of the channels below.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8 mb-24">
          <div className="bg-cream p-10 text-center flex flex-col items-center">
            <div className="w-12 h-12 bg-gold/10 rounded-full flex items-center justify-center text-gold mb-6">
              <Phone size={24} />
            </div>
            <h3 className="text-xl font-display mb-4">Call Us</h3>
            <p className="text-ink/60 text-sm font-light">+971 6 551 0666</p>
            <p className="text-ink/60 text-sm font-light">+971 50 967 8737</p>
          </div>
          <div className="bg-cream p-10 text-center flex flex-col items-center">
            <div className="w-12 h-12 bg-gold/10 rounded-full flex items-center justify-center text-gold mb-6">
              <Mail size={24} />
            </div>
            <h3 className="text-xl font-display mb-4">Email Us</h3>
            <p className="text-ink/60 text-sm font-light">mail@dalmaayurvedic.com</p>
            <p className="text-ink/60 text-sm font-light">info@dalmaayurvedic.com</p>
          </div>
          <div className="bg-cream p-10 text-center flex flex-col items-center">
            <div className="w-12 h-12 bg-gold/10 rounded-full flex items-center justify-center text-gold mb-6">
              <MapPin size={24} />
            </div>
            <h3 className="text-xl font-display mb-4">Visit Us</h3>
            <p className="text-ink/60 text-sm font-light">Al Zamil Building, Al Zahra Square</p>
            <p className="text-ink/60 text-sm font-light">Sharjah, UAE (Near Al Zahra Hospital)</p>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-start mb-24">
          <div className="bg-forest p-12 text-warm-white">
            <h3 className="text-3xl font-display mb-8">Our Location</h3>
            <div className="aspect-video bg-warm-white/10 mb-8 overflow-hidden">
              {/* Google Maps Embed Placeholder */}
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3606.340263673419!2d55.3908!3d25.3548!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjXCsDIxJzE3LjMiTiA1NcKwMjMnMjYuOSJF!5e0!3m2!1sen!2sae!4v1620000000000!5m2!1sen!2sae" 
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen={true} 
                loading="lazy"
                title="Dalma Ayurvedic Location"
              ></iframe>
            </div>
            <div className="flex gap-4 items-center">
              <Clock size={20} className="text-gold" />
              <div>
                <p className="text-sm font-semibold uppercase tracking-widest">Opening Hours</p>
                <p className="text-sm text-warm-white/60 font-light">Mon - Sat: 08:00 AM - 09:00 PM | Sun: Closed</p>
              </div>
            </div>
          </div>
          <BookingForm />
        </div>
      </div>
    </motion.div>
  );
}
