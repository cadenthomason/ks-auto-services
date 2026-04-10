import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { siteConfig } from "@/config/site.config";
import { Phone, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion, AnimatePresence } from "framer-motion";
import logoImg from "@assets/Gemini_Generated_Image_w6shuew6shuew6sh_1775848664016.png";

export function Navbar() {
  const [location] = useLocation();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "Services", href: "/services" },
    { name: "About", href: "/about" },
    { name: "Locations", href: "/locations" },
    { name: "FAQ", href: "/faq" },
  ];

  return (
    <header 
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        isScrolled ? "glass-panel shadow-lg py-3" : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <Link href="/" className="flex items-center">
            <img
              src={logoImg}
              alt={siteConfig.name}
              className="h-12 w-auto object-contain mix-blend-screen"
            />
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link 
                key={link.name} 
                href={link.href}
                className={`text-sm font-medium transition-colors hover:text-primary ${
                  location === link.href ? "text-primary" : "text-zinc-300"
                }`}
              >
                {link.name}
              </Link>
            ))}
          </nav>

          {/* CTA & Phone */}
          <div className="hidden md:flex items-center gap-4">
            <a href={`tel:${siteConfig.phone.replace(/[^0-9]/g, '')}`} className="flex items-center gap-2 text-zinc-300 hover:text-white transition-colors text-sm font-medium">
              <Phone className="w-4 h-4 text-primary" />
              {siteConfig.phone}
            </a>
            <a href={`tel:${siteConfig.phone.replace(/[^0-9]/g, '')}`}>
              <Button className="bg-primary text-primary-foreground font-semibold shadow-lg shadow-primary/20">
                <Phone className="w-4 h-4 mr-2" />
                Call to Schedule
              </Button>
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <button 
            className="md:hidden text-zinc-300 hover:text-white"
            onClick={() => setMobileMenuOpen(true)}
          >
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed inset-0 z-50 bg-background/95 backdrop-blur-xl md:hidden"
          >
            <div className="flex flex-col h-full p-6">
              <div className="flex justify-between items-center mb-12">
                <img src={logoImg} alt={siteConfig.name} className="h-10 w-auto object-contain mix-blend-screen" />
                <button onClick={() => setMobileMenuOpen(false)} className="text-zinc-400 hover:text-white">
                  <X className="w-8 h-8" />
                </button>
              </div>
              
              <nav className="flex flex-col gap-6 flex-1">
                {navLinks.map((link) => (
                  <Link 
                    key={link.name} 
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="text-2xl font-display font-medium text-zinc-200 hover:text-primary transition-colors"
                  >
                    {link.name}
                  </Link>
                ))}
              </nav>

              <div className="mt-auto flex flex-col gap-4 pb-8">
                <a href={`tel:${siteConfig.phone.replace(/[^0-9]/g, '')}`} className="flex items-center justify-center gap-2 p-4 rounded-xl bg-secondary text-white font-medium">
                  <Phone className="w-5 h-5 text-primary" />
                  Call {siteConfig.phone}
                </a>
                <a href={`tel:${siteConfig.phone.replace(/[^0-9]/g, '')}`} onClick={() => setMobileMenuOpen(false)}>
                  <Button className="w-full py-6 text-lg bg-primary text-primary-foreground">
                    <Phone className="w-5 h-5 mr-2" />
                    Call to Schedule
                  </Button>
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
