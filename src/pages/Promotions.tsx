import { motion } from 'motion/react';
import { SectionLabel } from '../components/ui/SectionLabel';
import { Button } from '../components/ui/Button';

const promotions = [
  {
    id: 1,
    badge: "20% OFF",
    title: "Summer Rejuvenation",
    desc: "Get 20% discount on all Rejuvenation packages booked this month. Restore your energy for the season ahead.",
    validity: "Valid until July 31, 2026",
  },
  {
    id: 2,
    badge: "FREE CONSULTATION",
    title: "First Visit Special",
    desc: "New to Ayurveda? Enjoy a complimentary initial consultation with our expert physicians when you book any treatment.",
    validity: "Ongoing Offer",
  },
  {
    id: 3,
    badge: "AED 200 OFF",
    title: "Stress Relief Bundle",
    desc: "Book a 5-day Stress Management course and get AED 200 off your total bill. Includes Sirodhara and Abhyanga.",
    validity: "Valid until June 15, 2026",
  }
];

export default function PromotionsPage() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="pt-32 pb-24 bg-warm-white"
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <SectionLabel>Special Offers</SectionLabel>
          <h1 className="text-5xl md:text-6xl mb-6">Current Promotions</h1>
          <p className="text-ink/60 max-w-2xl mx-auto font-light">
            Take advantage of our seasonal offers and special discounts to 
            start your journey towards holistic wellness.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {promotions.map((promo, index) => (
            <motion.div
              key={promo.id}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
              className="bg-forest p-10 relative overflow-hidden flex flex-col h-full"
            >
              <div className="absolute -right-8 -top-8 w-32 h-32 bg-gold/10 rounded-full" />
              
              <div className="inline-block bg-gold text-white text-[10px] font-bold px-3 py-1 mb-6 uppercase tracking-widest">
                {promo.badge}
              </div>

              <h3 className="text-2xl font-display text-warm-white mb-4">{promo.title}</h3>
              <p className="text-warm-white/70 font-light text-sm leading-relaxed mb-8 flex-grow">
                {promo.desc}
              </p>

              <div className="pt-6 border-t border-white/10">
                <p className="text-[10px] text-gold-pale uppercase tracking-widest mb-6">{promo.validity}</p>
                <Button variant="outline" className="w-full border-warm-white text-warm-white hover:bg-warm-white hover:text-forest">
                  Claim Offer
                </Button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
