import { motion } from "framer-motion";
import { ArrowDown, ArrowRight, Leaf, Award, ShieldCheck, Globe, Sparkles } from "lucide-react";
import heroBg from "@/assets/hero-bg.jpg";
import kyaariLogo from "@/assets/kyaari-logo-transparent.png";
import Hero3DScene from "./Hero3DScene";

const badges = [
  { icon: ShieldCheck, label: "FSSAI Certified" },
  { icon: Award, label: "IEC Registered" },
  { icon: Leaf, label: "GST Compliant" },
  { icon: Globe, label: "APEDA Ready" },
];

const floatingParticles = Array.from({ length: 6 }, (_, i) => ({
  id: i,
  x: Math.random() * 100,
  y: Math.random() * 100,
  size: 3 + Math.random() * 4,
  delay: Math.random() * 3,
  duration: 4 + Math.random() * 3,
}));

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-24 pb-24 sm:pt-16 sm:pb-16">
      {/* Background image with zoom */}
      <motion.div
        initial={{ scale: 1.15 }}
        animate={{ scale: 1 }}
        transition={{ duration: 2.5, ease: "easeOut" }}
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${heroBg})` }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-foreground/85 via-foreground/70 to-foreground/90" />
      <div className="absolute inset-0 bg-gradient-to-r from-primary/15 via-transparent to-secondary/10" />
      <div className="absolute inset-0 bg-grain pointer-events-none" />
      
      {/* 3D Scene Overlay */}
      <Hero3DScene />

      {/* Floating particles */}
      {floatingParticles.map((p) => (
        <motion.div
          key={p.id}
          className="absolute rounded-full bg-primary/20"
          style={{ left: `${p.x}%`, top: `${p.y}%`, width: p.size, height: p.size }}
          animate={{ y: [0, -20, 0], opacity: [0.2, 0.6, 0.2] }}
          transition={{ duration: p.duration, delay: p.delay, repeat: Infinity, ease: "easeInOut" }}
        />
      ))}

      {/* Decorative rings */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 0.07, scale: 1 }}
        transition={{ duration: 2, delay: 0.8 }}
        className="absolute top-16 right-12 w-[400px] h-[400px] rounded-full border-2 border-primary/40"
      />
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 0.05, scale: 1 }}
        transition={{ duration: 2, delay: 1.2 }}
        className="absolute -bottom-16 -left-16 w-[300px] h-[300px] rounded-full border-2 border-primary/30"
      />

      <div className="relative z-10 container mx-auto px-4 text-center">
        {/* Logo */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.3, type: "spring" }}
          className="flex justify-center mb-8"
        >
          <img
            src={kyaariLogo}
            alt="Kyaari Foods - Purity Guaranteed"
            className="h-20 sm:h-28 md:h-36 lg:h-44 w-auto drop-shadow-2xl"
          />
        </motion.div>

        {/* Ornamental line */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="w-20 h-0.5 bg-gradient-to-r from-primary to-gold mx-auto mb-8"
        />

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="text-primary-foreground/70 font-body text-xs sm:text-sm md:text-base font-light tracking-[0.2em] sm:tracking-[0.35em] uppercase mb-4 sm:mb-6 px-2"
        >
          From the Heartland of India · Since 2021
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.7 }}
          className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-7xl text-primary-foreground leading-[1.1] mb-3 sm:mb-4 px-2"
        >
          Premium Indian Exports
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.85 }}
          className="font-serif text-base sm:text-xl md:text-2xl lg:text-3xl italic text-primary-foreground/60 mb-3 sm:mb-4"
        >
          Pulses · Spices · Cattle Feed · Pickles
        </motion.p>

        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.6, delay: 1 }}
          className="w-32 h-px bg-gradient-to-r from-transparent via-primary-foreground/30 to-transparent mx-auto mb-8"
        />

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 1 }}
          className="max-w-3xl mx-auto text-primary-foreground/70 text-sm sm:text-base md:text-lg leading-relaxed mb-8 sm:mb-14 font-body font-light px-2"
        >
          Your trusted B2B export partner for premium-grade agricultural commodities —
          sourced directly from Jaunpur, Uttar Pradesh.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.2 }}
          className="flex flex-wrap justify-center gap-3 sm:gap-5 mb-10 sm:mb-16 px-2"
        >
          <a
            href="/contact"
            className="group inline-flex items-center justify-center rounded-full bg-primary px-7 sm:px-10 py-3 sm:py-3.5 text-sm sm:text-base font-medium text-primary-foreground shadow-glow-primary hover:shadow-premium transition-all duration-300 hover:-translate-y-1"
          >
            Request a Quote
            <ArrowRight className="ml-2.5 group-hover:translate-x-1.5 transition-transform duration-300" size={18} />
          </a>
          <a
            href="#products"
            className="group inline-flex items-center justify-center rounded-full border border-primary-foreground/30 px-7 sm:px-10 py-3 sm:py-3.5 text-sm sm:text-base font-medium text-primary-foreground hover:bg-primary-foreground/10 hover:border-primary-foreground/50 transition-all duration-300 hover:-translate-y-1"
          >
            Explore Products
            <ArrowDown className="ml-2 group-hover:translate-y-0.5 transition-transform" size={18} />
          </a>
        </motion.div>

        {/* Badges */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.4 }}
          className="flex flex-wrap justify-center gap-2 sm:gap-4 md:gap-6 px-2"
        >
          {badges.map((badge, i) => (
            <motion.span
              key={badge.label}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, delay: 1.5 + i * 0.12, type: "spring" }}
              className="flex items-center gap-1.5 sm:gap-2.5 px-3 sm:px-5 py-2 sm:py-2.5 rounded-full border border-primary/30 bg-primary/10 backdrop-blur-md text-primary-foreground text-xs sm:text-sm font-light tracking-wider uppercase"
            >
              <badge.icon size={16} className="text-primary" />
              {badge.label}
            </motion.span>
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.a
        href="#about"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8 }}
        className="hidden sm:flex absolute bottom-10 left-1/2 -translate-x-1/2 flex-col items-center gap-2 text-primary-foreground/50 hover:text-primary transition-colors"
      >
        <span className="text-xs font-body tracking-[0.3em] uppercase font-light">Scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
        >
          <ArrowDown size={20} />
        </motion.div>
      </motion.a>
    </section>
  );
};

export default HeroSection;
