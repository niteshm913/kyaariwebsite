import { motion } from "framer-motion";
import { MapPin, ExternalLink, Navigation } from "lucide-react";

const GOOGLE_MAPS_URL =
  "https://www.google.com/maps/place/Jaunpur,+Uttar+Pradesh,+India";
const EMBED_URL =
  "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d57536.94927489456!2d82.6689!3d25.7464!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x399b38e00ab5c22f%3A0x41bbd7e1d417d457!2sJaunpur%2C%20Uttar%20Pradesh%2C%20India!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin";

const LocationSection = () => {
  return (
    <section className="py-16 sm:py-20 md:py-28 bg-grain relative overflow-hidden">
      <div className="absolute inset-0 bg-grain pointer-events-none" />

      <div className="container mx-auto px-4 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-14"
        >
          <p className="text-primary font-body text-sm tracking-[0.3em] uppercase mb-3">
            Our Location
          </p>
          <h2 className="font-display text-2xl sm:text-3xl md:text-4xl lg:text-5xl text-foreground mb-4">
            Where We Operate
          </h2>
          <div className="w-16 h-0.5 bg-gradient-to-r from-primary to-gold mx-auto mb-6" />
          <p className="text-muted-foreground max-w-xl mx-auto text-base font-light leading-relaxed">
            Based in the heart of Uttar Pradesh, Kyaari Foods ships premium
            agricultural commodities from Jaunpur to markets worldwide.
          </p>
        </motion.div>

        {/* Map Card */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.15 }}
          className="max-w-5xl mx-auto"
        >
          <div className="rounded-2xl overflow-hidden shadow-card border border-border/60 bg-card">
            {/* Map embed */}
            <div className="relative w-full aspect-[16/9] md:aspect-[21/9]">
              <iframe
                src={EMBED_URL}
                className="absolute inset-0 w-full h-full border-0"
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Kyaari Foods Location - Jaunpur, UP, India"
              />
            </div>

            {/* Info bar */}
            <div className="p-5 md:p-7 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0 mt-0.5">
                  <MapPin size={18} className="text-primary" />
                </div>
                <div>
                  <h3 className="font-display text-lg text-foreground mb-0.5">
                    Kyaari Foods Pvt. Ltd.
                  </h3>
                  <p className="text-muted-foreground text-sm font-light">
                    Jaunpur, Uttar Pradesh, India
                  </p>
                </div>
              </div>

              <a
                href={GOOGLE_MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 rounded-full bg-primary px-7 py-3 text-sm font-medium text-primary-foreground shadow-glow-primary hover:bg-primary/90 transition-all duration-300 hover:-translate-y-0.5 whitespace-nowrap"
              >
                <Navigation size={16} />
                Open in Google Maps
                <ExternalLink size={14} className="opacity-70" />
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default LocationSection;
