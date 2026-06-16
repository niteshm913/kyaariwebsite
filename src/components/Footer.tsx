import { ArrowUp } from "lucide-react";
import kyaariLogo from "@/assets/kyaari-logo.png";

const Footer = () => {
  return (
    <footer className="bg-foreground relative">
      {/* Top decorative line */}
      <div className="h-1 bg-gradient-to-r from-primary via-gold to-secondary" />

      <div className="container mx-auto px-4 py-16">
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-8 sm:gap-12 mb-12 text-center sm:text-left">
          {/* Brand */}
          <div>
            <div className="mb-5 flex justify-center sm:justify-start">
              <img
                src={kyaariLogo}
                alt="Kyaari Foods - Purity Guaranteed"
                className="h-14 w-auto"
              />
            </div>
            <p className="text-primary-foreground/50 text-base leading-relaxed">
              Your trusted B2B export partner for premium Indian agricultural commodities.
              Quality, reliability, and transparency in every shipment.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display text-base text-primary-foreground/80 tracking-wider mb-5">Quick Links</h4>
            <div className="grid grid-cols-2 gap-3">
              {["About Us", "Products", "Why Us", "Markets", "Credentials", "Contact"].map((link) => (
                <a
                  key={link}
                  href={link === "Contact" ? "/contact" : `#${link.toLowerCase().replace(/\s/g, "")}`}
                  className="text-primary-foreground/50 text-base hover:text-primary transition-colors font-light"
                >
                  {link}
                </a>
              ))}
            </div>
          </div>

          {/* Products */}
          <div>
            <h4 className="font-display text-base text-primary-foreground/80 tracking-wider mb-5">Products</h4>
            <div className="space-y-3">
              {["Premium Pulses & Lentils", "Aromatic Whole & Ground Spices", "Nutritious Cattle Feed", "Traditional Indian Pickles"].map((item) => (
                <p key={item} className="text-primary-foreground/50 text-base font-light">{item}</p>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-primary-foreground/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-primary-foreground/40 text-sm text-center">
            © {new Date().getFullYear()} Kyaari Foods Private Limited · CIN: XXXXXXX · Jaunpur, UP, India · All Rights Reserved
          </p>
          <a
            href="#"
            className="w-11 h-11 rounded-full border border-primary-foreground/20 flex items-center justify-center text-primary-foreground/40 hover:text-primary hover:border-primary transition-all"
          >
            <ArrowUp size={18} />
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
