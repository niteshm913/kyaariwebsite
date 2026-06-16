import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import kyaariLogo from "@/assets/kyaari-logo.png";
import { Link, useLocation } from "react-router-dom";
import { categories } from "@/lib/data/products";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";

const navLinks = [
  { label: "About", href: "/#about" },
  { label: "Why Us", href: "/#advantages" },
  { label: "Markets", href: "/#markets" },
  { label: "Contact", href: "/contact" },
];

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const isHomePage = location.pathname === "/";

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const linkClass = `text-sm font-medium tracking-wide transition-colors duration-300 ${
    scrolled || !isHomePage
      ? "text-foreground hover:text-primary"
      : "text-primary-foreground/90 hover:text-primary-foreground"
  }`;

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled || !isHomePage
          ? "bg-background/90 backdrop-blur-xl border-b border-border/50 shadow-card"
          : "bg-transparent border-b border-transparent"
      }`}
    >
      <div className="container mx-auto flex items-center justify-between px-4 lg:px-8 py-3">
        <Link to="/" className="flex items-center">
          <img
            src={kyaariLogo}
            alt="Kyaari Foods - Purity Guaranteed"
            className="h-12 md:h-14 w-auto transition-all duration-300"
          />
        </Link>

        {/* Desktop */}
        <div className="hidden md:flex items-center gap-8">
          <Link to="/#about" className={linkClass}>About</Link>
          
          <NavigationMenu>
            <NavigationMenuList>
              <NavigationMenuItem>
                <NavigationMenuTrigger className={`bg-transparent px-0 py-0 h-auto font-medium tracking-wide data-[state=open]:bg-transparent hover:bg-transparent focus:bg-transparent ${linkClass}`}>
                  Products
                </NavigationMenuTrigger>
                <NavigationMenuContent>
                  <ul className="grid w-[400px] gap-3 p-4 md:w-[500px] md:grid-cols-2 lg:w-[600px]">
                    {categories.map((category) => (
                      <li key={category.id} className="row-span-1">
                        <div className="mb-2 text-sm font-medium text-foreground border-b pb-1">
                          {category.title}
                        </div>
                        <ul className="flex flex-col gap-1">
                          {category.products.map((product) => (
                            <li key={product.id}>
                              <NavigationMenuLink asChild>
                                <Link
                                  to={`/product/${category.id}/${product.id}`}
                                  className="block select-none space-y-1 rounded-md p-2 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground"
                                >
                                  <div className="text-sm font-medium leading-none">{product.name}</div>
                                </Link>
                              </NavigationMenuLink>
                            </li>
                          ))}
                        </ul>
                      </li>
                    ))}
                  </ul>
                </NavigationMenuContent>
              </NavigationMenuItem>
            </NavigationMenuList>
          </NavigationMenu>

          <Link to="/#advantages" className={linkClass}>Why Us</Link>
          <Link to="/#markets" className={linkClass}>Markets</Link>
          <Link to="/contact" className={linkClass}>Contact</Link>
          
          <Link
            to="/contact"
            className="inline-flex items-center justify-center rounded-full bg-primary px-6 py-2.5 text-sm font-medium text-primary-foreground hover:bg-primary/90 shadow-glow-primary transition-all duration-300 hover:-translate-y-0.5"
          >
            Get Quote
          </Link>
        </div>

        {/* Mobile toggle */}
        <button
          className={`md:hidden p-2 transition-colors ${scrolled || !isHomePage ? "text-foreground" : "text-primary-foreground"}`}
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -20, height: 0 }}
            animate={{ opacity: 1, y: 0, height: "auto" }}
            exit={{ opacity: 0, y: -20, height: 0 }}
            className="md:hidden glass-card mx-4 mt-2 mb-4 rounded-2xl overflow-hidden shadow-card max-h-[80vh] overflow-y-auto"
          >
            <div className="flex flex-col gap-1 p-4">
              <Link to="/#about" onClick={() => setOpen(false)} className="px-4 py-3 rounded-lg text-base font-medium text-foreground hover:bg-accent transition-colors">About</Link>
              
              <div className="px-4 py-2 font-medium text-primary mt-2">Products</div>
              <div className="pl-6 flex flex-col gap-2 border-l border-border/50 ml-6">
                {categories.map(c => (
                  <div key={c.id}>
                    <div className="text-sm font-medium text-muted-foreground mb-1">{c.title}</div>
                    <div className="flex flex-col gap-1 pl-2">
                      {c.products.map(p => (
                        <Link 
                          key={p.id} 
                          to={`/product/${c.id}/${p.id}`} 
                          onClick={() => setOpen(false)}
                          className="text-sm py-1.5 text-foreground hover:text-primary transition-colors"
                        >
                          {p.name}
                        </Link>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              <Link to="/#advantages" onClick={() => setOpen(false)} className="px-4 py-3 rounded-lg text-base font-medium text-foreground hover:bg-accent transition-colors mt-2">Why Us</Link>
              <Link to="/#markets" onClick={() => setOpen(false)} className="px-4 py-3 rounded-lg text-base font-medium text-foreground hover:bg-accent transition-colors">Markets</Link>
              <Link to="/contact" onClick={() => setOpen(false)} className="px-4 py-3 rounded-lg text-base font-medium text-foreground hover:bg-accent transition-colors">Contact</Link>
              
              <Link
                to="/contact"
                onClick={() => setOpen(false)}
                className="mt-2 mx-4 mb-2 inline-flex items-center justify-center rounded-full bg-primary px-6 py-3 text-base font-medium text-primary-foreground"
              >
                Get Quote
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
