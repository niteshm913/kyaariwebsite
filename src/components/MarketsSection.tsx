import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { CheckCircle2, Ship } from "lucide-react";
import Globe3D from "./Globe3D";

const markets = [
  { region: "Nepal", status: "Active", active: true, flag: "🇳🇵" },
  { region: "Bangladesh", status: "Active", active: true, flag: "🇧🇩" },
  { region: "UAE & Gulf States", status: "Active", active: true, flag: "🇦🇪" },
  { region: "Oman", status: "Active", active: true, flag: "🇴🇲" },
  { region: "Kuwait", status: "Expanding", active: true, flag: "🇰🇼" },
  { region: "South-East Asia", status: "Exploring", active: false, flag: "🌏" },
  { region: "United Kingdom", status: "Exploring", active: false, flag: "🇬🇧" },
  { region: "European Union", status: "Exploring", active: false, flag: "🇪🇺" },
];

const credentials = [
  { code: "FSSAI", name: "Food Safety and Standards Authority of India", desc: "License for manufacturing & trading" },
  { code: "IEC", name: "Import Export Code — DGFT", desc: "Mandatory for all export operations" },
  { code: "GST", name: "Full GST Compliance", desc: "Regular filings with zero defaults" },
  { code: "APEDA", name: "APEDA Registration", desc: "Eligible for RCMC & export incentives" },
  { code: "Phytosanitary", name: "PQIS Varanasi", desc: "Plant health certificates for every shipment" },
  { code: "RCMC", name: "Registration Cum Membership Certificate", desc: "For MEIS/RoDTEP benefits" },
];

const MarketsSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="markets" className="py-16 sm:py-28 lg:py-40 bg-section-alt bg-grain relative" ref={ref}>
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/20 to-transparent" />

      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-3 gap-8 lg:gap-12 items-center">
          {/* Markets */}
          <motion.div
            className="lg:col-span-1"
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7 }}
          >
            <div className="flex items-center gap-3 mb-4 justify-center lg:justify-start">
              <Ship className="text-primary" size={20} />
              <p className="text-secondary font-medium text-sm tracking-[0.3em] uppercase">
                Export Markets
              </p>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl text-foreground mb-4 sm:mb-6 text-center lg:text-left">
              Where We <span className="text-gradient-primary">Trade</span>
            </h2>
            <p className="text-muted-foreground mb-6 sm:mb-8 text-base sm:text-lg leading-relaxed font-light text-center lg:text-left">
              Kyaari Foods actively supplies domestic B2B buyers across Uttar Pradesh and is
              rapidly expanding its international footprint across South Asia, the Middle East, and beyond.
            </p>

            <div className="space-y-3">
              {markets.map((m, i) => (
                <motion.div
                  key={m.region}
                  initial={{ opacity: 0, x: -20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.4, delay: 0.3 + i * 0.06 }}
                  className="flex items-center justify-between bg-card rounded-xl px-6 py-4 shadow-card hover:shadow-card-hover transition-all duration-300 hover:-translate-y-0.5 border border-transparent hover:border-primary/10"
                >
                  <span className="flex items-center gap-3">
                    <span className="text-xl">{m.flag}</span>
                    <span className="text-foreground font-medium text-base">{m.region}</span>
                  </span>
                  <span
                    className={`px-4 py-1.5 rounded-full text-xs font-medium tracking-wide uppercase ${
                      m.active
                        ? "bg-secondary/10 text-secondary"
                        : "bg-muted text-muted-foreground"
                    }`}
                  >
                    {m.status}
                  </span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* 3D Globe (Center) */}
          <motion.div
            className="lg:col-span-1 w-full flex justify-center order-first lg:order-none mb-10 lg:mb-0"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 1, delay: 0.3 }}
          >
            <Globe3D />
          </motion.div>

          {/* Credentials */}
          <motion.div
            className="lg:col-span-1"
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <div className="flex items-center gap-3 mb-4 justify-center lg:justify-start">
              <CheckCircle2 className="text-secondary" size={20} />
              <p className="text-secondary font-medium text-sm tracking-[0.3em] uppercase">
                Credentials & Compliance
              </p>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl text-foreground mb-4 sm:mb-6 text-center lg:text-left">
              Fully Verified &{" "}
              <span className="text-gradient-secondary">Compliant</span>
            </h2>
            <p className="text-muted-foreground mb-6 sm:mb-8 text-base sm:text-lg leading-relaxed font-light text-center lg:text-left">
              Our complete regulatory standing ensures seamless customs clearance and
              buyer confidence across all international markets we operate in.
            </p>

            <div className="space-y-4">
              {credentials.map((cred, i) => (
                <motion.div
                  key={cred.code}
                  initial={{ opacity: 0, x: 20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.4, delay: 0.4 + i * 0.08 }}
                  className="flex items-start gap-4 bg-card rounded-xl p-5 shadow-card hover:shadow-card-hover transition-all duration-300 hover:-translate-y-0.5 border border-transparent hover:border-secondary/10"
                >
                  <div className="w-12 h-12 rounded-xl bg-secondary/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <CheckCircle2 className="text-secondary" size={22} />
                  </div>
                  <div>
                    <p className="font-medium text-foreground text-base">{cred.code}</p>
                    <p className="text-muted-foreground text-sm leading-relaxed font-light">{cred.name}</p>
                    <p className="text-muted-foreground/70 text-sm mt-0.5 font-light">{cred.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default MarketsSection;
