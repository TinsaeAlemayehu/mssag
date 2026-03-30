import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin } from 'lucide-react';

export const Footer = () => {
  return (
    <footer className="bg-ink text-cream/70 py-20 relative">
      {/* Top Gold Line */}
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-gold to-transparent opacity-50" />

      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-16 mb-20">
          {/* Col 1: Brand */}
          <div>
            <Link to="/" className="text-2xl font-display font-semibold text-warm-white mb-6 block">
              Dalma <span className="text-gold">Ayurvedic</span>
            </Link>
            <p className="text-gold-pale text-xs uppercase tracking-[0.3em] mb-6">
              "Feeling The Life In A Different Way"
            </p>
            <p className="text-sm leading-relaxed font-light mb-8">
              Experience authentic Kerala Ayurvedic treatments in Sharjah. 
              Dedicated to restoring balance and vitality through the 
              ancient wisdom of Ayurveda.
            </p>
          </div>

          {/* Col 2: Quick Links */}
          <div>
            <h4 className="text-warm-white font-display text-xl mb-8">Quick Links</h4>
            <ul className="grid grid-cols-2 gap-4 text-sm font-light">
              <li><Link to="/" className="hover:text-gold transition-colors">Home</Link></li>
              <li><Link to="/packages" className="hover:text-gold transition-colors">Packages</Link></li>
              <li><Link to="/promotions" className="hover:text-gold transition-colors">Promotions</Link></li>
              <li><Link to="/yoga" className="hover:text-gold transition-colors">Yoga</Link></li>
              <li><Link to="/gallery" className="hover:text-gold transition-colors">Gallery</Link></li>
              <li><Link to="/about" className="hover:text-gold transition-colors">About Us</Link></li>
              <li><Link to="/contact" className="hover:text-gold transition-colors">Contact</Link></li>
              <li><a href="#booking" className="hover:text-gold transition-colors">Book Now</a></li>
            </ul>
          </div>

          {/* Col 3: Contact */}
          <div>
            <h4 className="text-warm-white font-display text-xl mb-8">Contact Us</h4>
            <ul className="space-y-6 text-sm font-light">
              <li className="flex gap-4 items-start">
                <MapPin size={18} className="text-gold shrink-0" />
                <span>
                  Al Zamil Building, Al Zahra Square,<br />
                  Sharjah, UAE (Near Al Zahra Hospital)
                </span>
              </li>
              <li className="flex gap-4 items-center">
                <Phone size={18} className="text-gold shrink-0" />
                <span>+971 6 551 0666 | +971 50 967 8737</span>
              </li>
              <li className="flex gap-4 items-center">
                <Mail size={18} className="text-gold shrink-0" />
                <span>mail@dalmaayurvedic.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-10 border-t border-cream/10 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-[10px] uppercase tracking-widest text-cream/30">
            © {new Date().getFullYear()} Dalma Ayurvedic Centre. All Rights Reserved.
          </p>
          <div className="flex flex-wrap justify-center gap-4 text-[10px] uppercase tracking-widest text-cream/20">
            <span>Ayurvedic Treatment Sharjah</span>
            <span>Kerala Ayurveda UAE</span>
            <span>Panchakarma Sharjah</span>
            <span>Yoga Sharjah</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
