import { motion } from 'motion/react';
import { SectionLabel } from '../components/ui/SectionLabel';
import { OrnamentalDivider } from '../components/ui/OrnamentalDivider';

const doctors = [
  {
    name: "Dr. Rajesh Kumar",
    role: "Chief Physician",
    bio: "With over 20 years of experience in clinical Ayurveda, Dr. Rajesh specializes in chronic pain management and neurological disorders.",
    initials: "RK"
  },
  {
    name: "Dr. Lakshmi Nair",
    role: "Senior Consultant",
    bio: "An expert in women's health and rejuvenation therapies, Dr. Lakshmi has been with Dalma for over a decade.",
    initials: "LN"
  },
  {
    name: "Dr. Arun Varma",
    role: "Ayurvedic Specialist",
    bio: "Specializes in lifestyle disorders, stress management, and traditional Kerala Panchakarma techniques.",
    initials: "AV"
  }
];

export default function AboutPage() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="pt-32 pb-24 bg-warm-white"
    >
      <div className="max-w-7xl mx-auto px-6">
        {/* Story Section */}
        <div className="grid lg:grid-cols-2 gap-20 items-center mb-32">
          <div className="order-2 lg:order-1">
            <SectionLabel>Our Philosophy</SectionLabel>
            <h1 className="text-5xl md:text-6xl mb-8">Authentic Wisdom, <br />Modern Care</h1>
            <div className="space-y-6 text-ink/70 font-light text-lg leading-relaxed">
              <p>
                Founded in 2001, Dalma Ayurvedic was born out of a passion for 
                preserving and sharing the profound healing power of Ayurveda. 
                We believe that health is not merely the absence of disease, 
                but a state of complete physical, mental, and spiritual well-being.
              </p>
              <p>
                Our approach is rooted in the classical texts of Ayurveda, 
                yet adapted to meet the needs of the modern individual living 
                in the fast-paced environment of the UAE.
              </p>
              <p>
                Every treatment at Dalma is a ritual of healing, performed with 
                the utmost respect for the individual's unique constitution (Prakriti) 
                and the natural laws of balance.
              </p>
            </div>
          </div>
          <div className="order-1 lg:order-2 aspect-[4/5] bg-cream relative overflow-hidden">
            <img 
              src="https://picsum.photos/seed/about/800/1000" 
              alt="Our Story" 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 border-[20px] border-warm-white/20" />
          </div>
        </div>

        <OrnamentalDivider className="mb-32" />

        {/* Doctors Section */}
        <div className="mb-32">
          <div className="text-center mb-16">
            <SectionLabel>Our Experts</SectionLabel>
            <h2 className="text-4xl md:text-5xl">Meet Our Physicians</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {doctors.map((doc, i) => (
              <motion.div
                key={doc.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-cream p-10 text-center border-b-2 border-transparent hover:border-gold transition-all duration-500"
              >
                <div className="w-20 h-20 bg-forest rounded-full mx-auto mb-6 flex items-center justify-center text-gold text-2xl font-display">
                  {doc.initials}
                </div>
                <h3 className="text-2xl font-display mb-2">{doc.name}</h3>
                <p className="text-gold text-xs uppercase tracking-widest mb-6 font-semibold">{doc.role}</p>
                <p className="text-ink/60 text-sm font-light leading-relaxed">{doc.bio}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Certifications */}
        <div className="bg-forest p-16 text-center">
          <SectionLabel className="text-gold-pale">Quality Assurance</SectionLabel>
          <h2 className="text-3xl md:text-4xl text-warm-white font-display mb-12">Our Certifications</h2>
          <div className="flex flex-wrap justify-center gap-12 opacity-50 grayscale hover:grayscale-0 transition-all duration-500">
            {/* Placeholder for certification logos */}
            <div className="text-warm-white font-display text-xl border border-white/20 px-6 py-3">MOH Certified</div>
            <div className="text-warm-white font-display text-xl border border-white/20 px-6 py-3">ISO 9001:2015</div>
            <div className="text-warm-white font-display text-xl border border-white/20 px-6 py-3">Ayush Premium</div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
