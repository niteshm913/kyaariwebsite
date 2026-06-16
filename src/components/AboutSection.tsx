import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { TrendingUp, Package, Factory, Calendar } from "lucide-react";

const stats = [
  { icon: TrendingUp, value: "₹1Cr+", label: "Capital Invested", desc: "In infrastructure & operations" },
  { icon: Package, value: "4", label: "Export Categories", desc: "Pulses, Spices, Feed & Pickles" },
  { icon: Factory, value: "1T/day", label: "Grinding Capacity", desc: "In-house spice processing" },
  { icon: Calendar, value: "3+", label: "Years of Operations", desc: "Trusted & growing steadily" },
];

const AboutSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="py-16 sm:py-28 lg:py-40 bg-grain relative overflow-hidden" ref={ref}>
      <div className="absolute -top-40 -right-40 w-96 h-96 rounded-full bg-primary/5 blur-3xl" />
      <div className="absolute -bottom-20 -left-20 w-72 h-72 rounded-full bg-secondary/5 blur-3xl" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <div className="divider-ornament justify-start max-lg:justify-center mb-5">
              <span className="text-secondary font-medium text-sm tracking-[0.3em] uppercase">
                Who We Are
              </span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-[3.5rem] text-foreground leading-tight mb-6 sm:mb-8 text-center lg:text-left">
              Rooted in the
              <br />
              <span className="text-gradient-secondary">Indian Heartland</span>
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-6 text-base sm:text-lg font-light text-center lg:text-left">
              <strong className="text-foreground font-medium">Kyaari Foods Private Limited</strong> is a commodity trading and export company headquartered in
              Jaunpur, Uttar Pradesh — one of India's most fertile agricultural belts. Over years of
              meticulous market development, we have built a sterling reputation for reliable supply,
              consistent quality, and transparent business practices.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-6 text-base sm:text-lg font-light text-center lg:text-left">
              We specialise in four high-demand categories — <strong className="text-foreground font-medium">pulses, spices, cattle feed, and
              pickles</strong> — and maintain deep supplier networks across the entire UP belt, ensuring
              competitive pricing without ever compromising on quality standards.
            </p>
            <p className="text-muted-foreground leading-relaxed text-base sm:text-lg font-light text-center lg:text-left">
              Our mission is simple: bridge the gap between India's exceptional agricultural produce
              and global markets that demand premium quality, reliability, and transparency in every shipment.
            </p>

            <div className="mt-8 sm:mt-10 flex flex-col sm:flex-row gap-3 sm:gap-4 items-center lg:items-start">
              <a
                href="#products"
                className="inline-flex items-center gap-2 rounded-full bg-secondary px-8 py-3 text-base font-medium text-secondary-foreground hover:bg-secondary/90 transition-all duration-300 hover:-translate-y-0.5"
              >
                Our Products
              </a>
              <a
                href="/contact"
                className="inline-flex items-center gap-2 rounded-full border border-border px-8 py-3 text-base font-medium text-foreground hover:bg-accent transition-all duration-300"
              >
                Get In Touch
              </a>
            </div>
          </motion.div>

          {/* Right - Stats */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6"
          >
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.3 + i * 0.12 }}
                className="bg-card rounded-2xl p-8 shadow-card hover:shadow-premium transition-all duration-500 group hover:-translate-y-2 border border-transparent hover:border-primary/15"
              >
                <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mb-5 group-hover:bg-primary group-hover:scale-110 transition-all duration-300">
                  <stat.icon className="text-primary group-hover:text-primary-foreground transition-colors" size={26} />
                </div>
                <p className="font-display text-4xl md:text-5xl text-foreground mb-1">
                  {stat.value}
                </p>
                <p className="text-foreground text-base font-medium mb-1">{stat.label}</p>
                <p className="text-muted-foreground text-sm font-light">{stat.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
