import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Mail, MapPin, Phone, Send, Clock, Globe } from "lucide-react";
import emailjs from "@emailjs/browser";

const ContactSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    product: "",
    message: "",
  });

  const handleSubmit = (e) => {
    e.preventDefault();

    setLoading(true);

    const templateParams = {
      name: formData.name,
      email: formData.email,
      company: formData.company || "Not provided",
      product: formData.product || "Not selected",
      message: formData.message || "No message",
    };

    emailjs
      .send(
        "service_6d52sff", 
        "template_z7vf11e", 
        templateParams,
        "_DV_oLxFxj5-x8kIp", 
      )
      .then(() => {
        setLoading(false);

        alert("Enquiry sent successfully ✅");

        // Reset form
        setFormData({
          name: "",
          email: "",
          company: "",
          product: "",
          message: "",
        });
      })
      .catch((error) => {
        setLoading(false);
        console.error(error);
        alert("Failed to send enquiry ❌");
      });
  };

  return (
    <section
      id="contact"
      className="relative py-16 sm:py-28 lg:py-40 overflow-hidden"
      ref={ref}>
      <div className="absolute inset-0 bg-gradient-to-br from-foreground via-foreground/95 to-secondary/80" />
      <div className="absolute inset-0 bg-grain pointer-events-none" />
      <div className="absolute -top-20 -right-20 w-80 h-80 rounded-full border border-primary-foreground/5" />
      <div className="absolute -bottom-32 -left-32 w-[450px] h-[450px] rounded-full border border-primary-foreground/5" />

      <div className="relative z-10 container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16">
          <div className="divider-ornament mb-5">
            <span className="text-primary font-medium text-sm tracking-[0.3em] uppercase">
              Get In Touch
            </span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-[3.5rem] text-primary-foreground mb-4 sm:mb-6">
            Ready to Source from India's Best?
          </h2>
          <p className="text-primary-foreground/70 text-lg max-w-2xl mx-auto font-light">
            Contact our export team for product samples, competitive pricing,
            minimum order quantities, and shipping details.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-10 max-w-6xl mx-auto">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="lg:col-span-2 space-y-5">
            {[
              {
                icon: Mail,
                label: "Export Enquiries",
                value: "exports@kyaarifoods.com",
                href: "mailto:exports@kyaarifoods.com",
              },
              {
                icon: Phone,
                label: "Phone / WhatsApp",
                value: "+91 9876 543 210",
                href: "tel:+919876543210",
              },
              {
                icon: MapPin,
                label: "Headquarters",
                value: "Jaunpur, Uttar Pradesh, India 222001",
              },
              {
                icon: Clock,
                label: "Business Hours",
                value: "Mon – Sat · 9:00 AM – 6:00 PM IST",
              },
              {
                icon: Globe,
                label: "Website",
                value: "kyaarifoods.com",
                href: "https://kyaarifoods.com",
              },
            ].map((item) => (
              <div
                key={item.label}
                className="flex items-start gap-4 bg-primary-foreground/5 backdrop-blur-sm rounded-xl p-5 border border-primary-foreground/10">
                <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center flex-shrink-0">
                  <item.icon className="text-primary" size={22} />
                </div>
                <div>
                  <p className="text-primary-foreground/60 text-sm uppercase tracking-wider font-medium mb-1">
                    {item.label}
                  </p>
                  {item.href ? (
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-primary-foreground font-medium text-base hover:text-primary transition-colors">
                      {item.value}
                    </a>
                  ) : (
                    <p className="text-primary-foreground font-medium text-base">
                      {item.value}
                    </p>
                  )}
                </div>
              </div>
            ))}

            <p className="text-primary-foreground/50 text-sm pt-2 font-light">
              Also listed on{" "}
              <span className="font-medium text-primary-foreground/70">
                IndiaMART
              </span>
              ,{" "}
              <span className="font-medium text-primary-foreground/70">
                Alibaba
              </span>{" "}
              &{" "}
              <span className="font-medium text-primary-foreground/70">
                TradeIndia
              </span>
            </p>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="lg:col-span-3">
            <form
              onSubmit={handleSubmit}
              className="bg-primary-foreground/5 backdrop-blur-sm rounded-2xl p-8 border border-primary-foreground/10 space-y-5">
              <h3 className="font-display text-2xl text-primary-foreground mb-3">
                Send an Enquiry
              </h3>
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-primary-foreground/60 text-sm uppercase tracking-wider font-medium mb-2 block">
                    Your Name
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                    className="w-full bg-primary-foreground/10 border border-primary-foreground/15 rounded-lg px-4 py-3 text-base text-primary-foreground placeholder:text-primary-foreground/30 focus:outline-none focus:border-primary/50 transition-colors"
                    placeholder="John Smith"
                  />
                </div>
                <div>
                  <label className="text-primary-foreground/60 text-sm uppercase tracking-wider font-medium mb-2 block">
                    Email
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                    className="w-full bg-primary-foreground/10 border border-primary-foreground/15 rounded-lg px-4 py-3 text-base text-primary-foreground placeholder:text-primary-foreground/30 focus:outline-none focus:border-primary/50 transition-colors"
                    placeholder="john@company.com"
                  />
                </div>
              </div>
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-primary-foreground/60 text-sm uppercase tracking-wider font-medium mb-2 block">
                    Company
                  </label>
                  <input
                    type="text"
                    value={formData.company}
                    onChange={(e) =>
                      setFormData({ ...formData, company: e.target.value })
                    }
                    className="w-full bg-primary-foreground/10 border border-primary-foreground/15 rounded-lg px-4 py-3 text-base text-primary-foreground placeholder:text-primary-foreground/30 focus:outline-none focus:border-primary/50 transition-colors"
                    placeholder="Company name"
                  />
                </div>
                <div>
                  <label className="text-primary-foreground/60 text-sm uppercase tracking-wider font-medium mb-2 block">
                    Product Interest
                  </label>
                  <select
                    value={formData.product}
                    onChange={(e) =>
                      setFormData({ ...formData, product: e.target.value })
                    }
                    className="w-full bg-primary-foreground/10 border border-primary-foreground/15 rounded-lg px-4 py-3 text-base text-primary-foreground focus:outline-none focus:border-primary/50 transition-colors">
                    <option value="" className="text-foreground">
                      Select product
                    </option>
                    <option value="Pulses" className="text-foreground">
                      Pulses
                    </option>
                    <option value="Spices" className="text-foreground">
                      Spices
                    </option>
                    <option value="Cattle Feed" className="text-foreground">
                      Cattle Feed
                    </option>
                    <option value="Pickles" className="text-foreground">
                      Pickles
                    </option>
                    <option value="Multiple" className="text-foreground">
                      Multiple Products
                    </option>
                  </select>
                </div>
              </div>
              <div>
                <label className="text-primary-foreground/60 text-sm uppercase tracking-wider font-medium mb-2 block">
                  Message
                </label>
                <textarea
                  rows={4}
                  value={formData.message}
                  onChange={(e) =>
                    setFormData({ ...formData, message: e.target.value })
                  }
                  className="w-full bg-primary-foreground/10 border border-primary-foreground/15 rounded-lg px-4 py-3 text-base text-primary-foreground placeholder:text-primary-foreground/30 focus:outline-none focus:border-primary/50 transition-colors resize-none"
                  placeholder="Tell us about your requirements, quantities, and delivery timeline..."
                />
              </div>
              <button
                type="submit"
                disabled={loading}
                className="w-full inline-flex items-center justify-center gap-2.5 rounded-full bg-primary px-8 py-3.5 text-base font-medium text-primary-foreground hover:shadow-premium transition-all duration-300 hover:-translate-y-0.5 disabled:opacity-60">
                {loading ? "Sending..." : "Send Enquiry"} <Send size={18} />
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
