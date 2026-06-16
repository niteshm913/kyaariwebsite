import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Search, ClipboardCheck, Package, Ship } from "lucide-react";

const steps = [
  {
    icon: Search,
    step: "01",
    title: "Sourcing",
    description: "We source directly from farmers and mills across Uttar Pradesh's most fertile belts, ensuring freshness and traceability.",
  },
  {
    icon: ClipboardCheck,
    step: "02",
    title: "Quality Check",
    description: "Every batch undergoes rigorous testing for moisture, purity, foreign matter, and grade consistency at our in-house lab.",
  },
  {
    icon: Package,
    step: "03",
    title: "Processing & Packing",
    description: "Products are cleaned, graded, and packed in export-grade packaging — customised to buyer specifications and labelling needs.",
  },
  {
    icon: Ship,
    step: "04",
    title: "Export & Delivery",
    description: "Complete documentation, customs clearance, and shipment coordination via major Indian ports with real-time tracking.",
  },
];

const ProcessSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section className="py-16 sm:py-28 lg:py-40 bg-warm bg-grain relative overflow-hidden" ref={ref}>
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/20 to-transparent" />

      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-20"
        >
          <div className="divider-ornament mb-5">
            <span className="text-secondary font-medium text-sm tracking-[0.3em] uppercase">
              Our Process
            </span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-[3.5rem] text-foreground mb-4 sm:mb-6">
            From Farm to{" "}
            <span className="text-gradient-gold">Global Markets</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg leading-relaxed font-light">
            A streamlined, transparent supply chain that ensures every shipment
            meets the highest international standards.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, i) => (
            <motion.div
              key={step.step}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              className="relative text-center group"
            >
              {i < steps.length - 1 && (
                <div className="hidden lg:block absolute top-12 left-[60%] w-[80%] h-px bg-gradient-to-r from-primary/30 to-transparent" />
              )}
              <div className="w-24 h-24 rounded-2xl bg-card shadow-card mx-auto mb-6 flex items-center justify-center group-hover:shadow-premium group-hover:-translate-y-2 transition-all duration-500 border border-transparent group-hover:border-primary/15">
                <step.icon className="text-primary" size={36} />
              </div>
              <span className="text-primary/20 font-display text-5xl">{step.step}</span>
              <h3 className="font-display text-xl text-foreground mt-2 mb-3">{step.title}</h3>
              <p className="text-muted-foreground text-base leading-relaxed font-light">{step.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProcessSection;
