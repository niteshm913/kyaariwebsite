import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { ShieldCheck, BarChart3, FileCheck, Truck, CreditCard, Scale, Handshake, Leaf } from "lucide-react";

const advantages = [
  {
    icon: Truck,
    title: "Supply Reliability",
    description:
      "Strong relationships with growers and mills across UP ensure consistent availability even during seasonal shortfalls.",
  },
  {
    icon: ShieldCheck,
    title: "Quality Assurance",
    description:
      "Products inspected for moisture, foreign matter, and grade consistency. Phytosanitary certificates are standard on every shipment.",
  },
  {
    icon: BarChart3,
    title: "Transparent Pricing",
    description:
      "Real-time price benchmarking against NCDEX, MCX, and SOPA indices ensures fair, competitive rates with no hidden margins.",
  },
  {
    icon: FileCheck,
    title: "Documentation Ready",
    description:
      "Full export documentation handled in-house: IEC, COO, phytosanitary cert, APEDA registration, packing list, and shipping bill.",
  },
  {
    icon: Scale,
    title: "Flexible Volumes",
    description:
      "From 5-tonne pilot orders to full container loads (FCL/LCL) — we serve importers at every stage of their sourcing journey.",
  },
  {
    icon: CreditCard,
    title: "Secure Payment Terms",
    description:
      "Structured payment terms including advance, LC at sight, and post-dated instruments for long-term partnership trust.",
  },
  {
    icon: Handshake,
    title: "Dedicated Account Manager",
    description:
      "Every buyer gets a single point of contact who understands their requirements and ensures seamless order fulfilment.",
  },
  {
    icon: Leaf,
    title: "Sustainable Sourcing",
    description:
      "We work directly with farming communities, promoting sustainable practices and ensuring traceability from farm to port.",
  },
];

const AdvantagesSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="advantages" className="py-16 sm:py-28 lg:py-40 bg-grain relative overflow-hidden" ref={ref}>
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-secondary/20 to-transparent" />

      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-20"
        >
          <div className="divider-ornament mb-5">
            <span className="text-secondary font-medium text-sm tracking-[0.3em] uppercase">
              Our Advantage
            </span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-[3.5rem] text-foreground mb-4 sm:mb-6">
            Why Export Partners{" "}
            <span className="text-gradient-secondary">Trust Us</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg leading-relaxed font-light">
            We are not a broker. We are a hands-on trading company with owned operations,
            verified credentials, and a clear accountability chain from farm to freight.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {advantages.map((adv, i) => (
            <motion.div
              key={adv.title}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.08, ease: "easeOut" }}
              className="bg-card rounded-2xl p-8 shadow-card hover:shadow-premium transition-all duration-500 group hover:-translate-y-2 border border-transparent hover:border-primary/15 text-center"
            >
              <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mb-6 mx-auto group-hover:bg-primary group-hover:scale-110 transition-all duration-300">
                <adv.icon className="text-primary group-hover:text-primary-foreground transition-colors" size={30} />
              </div>
              <h3 className="font-display text-lg text-foreground mb-3">
                {adv.title}
              </h3>
              <p className="text-muted-foreground text-base leading-relaxed font-light">
                {adv.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AdvantagesSection;
