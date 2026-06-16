import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import Tilt from "react-parallax-tilt";
import { ArrowRight } from "lucide-react";
import pulsesImg from "@/assets/pulses.jpg";
import spicesImg from "@/assets/spices.jpg";
import cattleFeedImg from "@/assets/cattle-feed.jpg";
import picklesImg from "@/assets/pickles.jpg";

import { Link } from "react-router-dom";
import { categories } from "@/lib/data/products";

const categoryImages: Record<string, string> = {
  "pulses": pulsesImg,
  "spices": spicesImg,
  "cattle-feed": cattleFeedImg,
  "pickles": picklesImg,
};

const ProductsSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="products" className="py-16 sm:py-28 lg:py-40 bg-section-alt bg-grain relative" ref={ref}>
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
              Export Portfolio
            </span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-[3.5rem] text-foreground mb-4 sm:mb-6">
            Four Categories.{" "}
            <span className="text-gradient-secondary">Uncompromised Quality.</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg leading-relaxed font-light">
            Every product we export undergoes rigorous quality checks, meets international
            food safety standards, and is packed to preserve freshness across continents.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 lg:gap-10">
          {categories.map((category, i) => (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: i * 0.15, ease: "easeOut" }}
              className="h-full"
            >
              <Tilt tiltMaxAngleX={3} tiltMaxAngleY={3} scale={1.01} transitionSpeed={2500} className="h-full">
                <div className="group h-full flex flex-col bg-card rounded-2xl overflow-hidden shadow-card hover:shadow-premium transition-all duration-500 hover:-translate-y-2 border border-transparent hover:border-primary/15">
                  <div className="relative h-64 lg:h-72 overflow-hidden shrink-0">
                <img
                  src={categoryImages[category.id]}
                  alt={category.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000 ease-out"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 via-foreground/30 to-transparent" />
                <div className="absolute bottom-6 left-7 right-7">
                  <p className="text-primary-foreground/80 text-sm font-light tracking-[0.2em] uppercase mb-1">
                    {category.tagline}
                  </p>
                  <h3 className="font-display text-3xl lg:text-4xl text-primary-foreground">
                    {category.title}
                  </h3>
                </div>
              </div>
              <div className="p-8 flex-1 flex flex-col">
                <p className="text-muted-foreground text-base leading-relaxed mb-5 font-light">
                  {category.description}
                </p>
                <div className="flex flex-wrap gap-2 mb-5">
                  {category.products.slice(0, 6).map((product) => (
                    <Link
                      key={product.id}
                      to={`/product/${category.id}/${product.id}`}
                      className="px-3.5 py-1.5 rounded-full bg-accent text-accent-foreground text-sm font-light hover:bg-primary hover:text-primary-foreground transition-colors"
                    >
                      {product.name}
                    </Link>
                  ))}
                  </div>
                  <div className="flex items-center justify-between pt-5 mt-auto border-t border-border/50">
                    <span className="text-sm text-secondary font-medium tracking-wide uppercase">
                      {category.highlight}
                    </span>
                    <a
                      href="/contact"
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:gap-3 transition-all"
                    >
                      Enquire <ArrowRight size={14} />
                    </a>
                  </div>
                </div>
              </div>
            </Tilt>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProductsSection;
