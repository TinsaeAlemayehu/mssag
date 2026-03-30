import { motion } from 'motion/react';
import { SectionLabel } from '../components/ui/SectionLabel';
import { Button } from '../components/ui/Button';

const yogaPrograms = [
  {
    title: "Hatha Yoga",
    desc: "Focus on physical postures (asanas) and breathing techniques to improve strength, flexibility, and balance.",
    duration: "60 Minutes",
  },
  {
    title: "Pranayama",
    desc: "Ancient breathing exercises that help regulate energy flow, calm the nervous system, and reduce stress.",
    duration: "45 Minutes",
  },
  {
    title: "Meditation",
    desc: "Guided sessions to cultivate mindfulness, mental clarity, and deep inner stillness.",
    duration: "30 Minutes",
  },
  {
    title: "Yoga Therapy",
    desc: "Customized yoga practices designed to address specific health conditions in conjunction with Ayurveda.",
    duration: "75 Minutes",
  }
];

export default function YogaPage() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="pt-32 pb-24 bg-warm-white"
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center mb-24">
          <div>
            <SectionLabel>Mind-Body Balance</SectionLabel>
            <h1 className="text-5xl md:text-6xl mb-8">Yoga & Meditation</h1>
            <div className="space-y-6 text-ink/70 font-light text-lg leading-relaxed">
              <p>
                Yoga and Ayurveda are sister sciences that originated in ancient 
                India. While Ayurveda focuses on the health of the body, Yoga 
                focuses on the health of the mind and spirit.
              </p>
              <p>
                At Dalma Ayurvedic, we integrate these two disciplines to provide 
                a truly holistic healing experience. Our yoga sessions are 
                designed to complement your Ayurvedic treatments, helping you 
                achieve deeper levels of relaxation and recovery.
              </p>
            </div>
          </div>
          <div className="aspect-square bg-forest relative overflow-hidden">
            <img 
              src="https://picsum.photos/seed/yoga/800/800" 
              alt="Yoga Practice" 
              className="w-full h-full object-cover opacity-60"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-forest to-transparent" />
            <div className="absolute bottom-10 left-10">
              <h3 className="text-3xl text-warm-white font-display mb-2">Find Your Center</h3>
              <p className="text-gold-pale text-xs uppercase tracking-widest">Daily Sessions Available</p>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-24">
          {yogaPrograms.map((program, index) => (
            <motion.div
              key={program.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-cream p-8 border-l-2 border-gold"
            >
              <h4 className="text-xl font-display mb-4">{program.title}</h4>
              <p className="text-sm text-ink/60 font-light mb-6 leading-relaxed">{program.desc}</p>
              <span className="text-[10px] uppercase tracking-widest text-gold font-semibold">
                Duration: {program.duration}
              </span>
            </motion.div>
          ))}
        </div>

        <div className="bg-forest p-12 text-center">
          <h2 className="text-3xl md:text-4xl text-warm-white font-display mb-6">Weekly Schedule</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-warm-white/80 text-sm font-light">
              <thead>
                <tr className="border-b border-white/10">
                  <th className="py-4 px-4 text-gold-pale uppercase tracking-widest text-[10px]">Time</th>
                  <th className="py-4 px-4 text-gold-pale uppercase tracking-widest text-[10px]">Mon - Wed</th>
                  <th className="py-4 px-4 text-gold-pale uppercase tracking-widest text-[10px]">Thu - Sat</th>
                  <th className="py-4 px-4 text-gold-pale uppercase tracking-widest text-[10px]">Sunday</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-white/5">
                  <td className="py-4 px-4">07:00 AM</td>
                  <td className="py-4 px-4">Hatha Yoga</td>
                  <td className="py-4 px-4">Pranayama</td>
                  <td className="py-4 px-4">Meditation</td>
                </tr>
                <tr className="border-b border-white/5">
                  <td className="py-4 px-4">06:00 PM</td>
                  <td className="py-4 px-4">Restorative</td>
                  <td className="py-4 px-4">Hatha Yoga</td>
                  <td className="py-4 px-4">Closed</td>
                </tr>
              </tbody>
            </table>
          </div>
          <Button className="mt-12">Enquire Now</Button>
        </div>
      </div>
    </motion.div>
  );
}
