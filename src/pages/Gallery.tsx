import { useState } from 'react';
import { motion } from 'motion/react';
import { SectionLabel } from '../components/ui/SectionLabel';
import Lightbox from 'yet-another-react-lightbox';
import 'yet-another-react-lightbox/styles.css';

const images = [
  { src: 'https://picsum.photos/seed/ayurveda1/800/1000', alt: 'Treatment Room' },
  { src: 'https://picsum.photos/seed/ayurveda2/1000/800', alt: 'Herbal Medicines' },
  { src: 'https://picsum.photos/seed/ayurveda3/800/800', alt: 'Yoga Session' },
  { src: 'https://picsum.photos/seed/ayurveda4/800/1200', alt: 'Sirodhara' },
  { src: 'https://picsum.photos/seed/ayurveda5/1200/800', alt: 'Reception Area' },
  { src: 'https://picsum.photos/seed/ayurveda6/800/1000', alt: 'Massage Therapy' },
  { src: 'https://picsum.photos/seed/ayurveda7/1000/1000', alt: 'Herbal Garden' },
  { src: 'https://picsum.photos/seed/ayurveda8/800/600', alt: 'Consultation Room' },
];

export default function GalleryPage() {
  const [index, setIndex] = useState(-1);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="pt-32 pb-24 bg-warm-white"
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <SectionLabel>Visual Journey</SectionLabel>
          <h1 className="text-5xl md:text-6xl mb-6">Our Gallery</h1>
          <p className="text-ink/60 max-w-2xl mx-auto font-light">
            Take a glimpse into our sanctuary of healing. From our traditional 
            treatment rooms to our authentic herbal preparations.
          </p>
        </div>

        <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
          {images.map((image, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="relative group cursor-pointer overflow-hidden"
              onClick={() => setIndex(i)}
            >
              <img
                src={image.src}
                alt={image.alt}
                className="w-full h-auto transition-transform duration-700 group-hover:scale-110"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-forest/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <span className="text-warm-white uppercase tracking-[0.3em] text-xs font-semibold border border-warm-white/30 px-6 py-2">
                  View Large
                </span>
              </div>
            </motion.div>
          ))}
        </div>

        <Lightbox
          index={index}
          open={index >= 0}
          close={() => setIndex(-1)}
          slides={images.map(img => ({ src: img.src }))}
        />
      </div>
    </motion.div>
  );
}
