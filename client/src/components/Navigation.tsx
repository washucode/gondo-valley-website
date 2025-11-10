import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";
import logoImage from "@assets/gondo Valley_1762777848274.png";

export default function Navigation() {
  const [location] = useLocation();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { href: "/", label: "Home" },
    { href: "#products", label: "Products" },
    { href: "#about", label: "About" },
    { href: "#sustainability", label: "Sustainability" },
    { href: "#visionary", label: "Visionary" },
    { href: "#contact", label: "Contact" },
  ];

  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (href.startsWith("#")) {
      e.preventDefault();
      const element = document.querySelector(href);
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
        setIsMobileMenuOpen(false);
      }
    }
  };

  const handleGetQuote = () => {
    const contactSection = document.querySelector("#contact");
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: "smooth" });
      setIsMobileMenuOpen(false);
    }
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? "bg-background/95 backdrop-blur-md border-b" : "bg-transparent"
      }`}
      data-testid="navigation"
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <Link 
            href="/" 
            data-testid="link-home"
            className={`flex items-center gap-3 hover-elevate active-elevate-2 rounded-md px-2 py-1 ${
              !isScrolled ? "text-white" : ""
            }`}
          >
            <img src={logoImage} alt="Gondo Valley Fruits Ltd" className="h-12 w-12" />
            <span className="font-bold text-lg hidden sm:block">Gondo Valley</span>
          </Link>

          <div className="hidden md:flex items-center gap-6">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => scrollToSection(e, item.href)}
                className={`text-sm font-medium transition-colors ${
                  !isScrolled 
                    ? "text-white hover:text-white/80" 
                    : location === item.href 
                      ? "text-primary hover:text-primary/80" 
                      : "text-foreground hover:text-primary"
                }`}
                data-testid={`link-${item.label.toLowerCase()}`}
              >
                {item.label}
              </a>
            ))}
            <Button variant="default" onClick={handleGetQuote} data-testid="button-get-quote">
              Get a Quote
            </Button>
          </div>

          <Button
            variant="ghost"
            size="icon"
            className={`md:hidden ${
              !isScrolled 
                ? "bg-white/20 backdrop-blur-md border border-white/30 text-white hover:bg-white/30" 
                : ""
            }`}
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            data-testid="button-mobile-menu"
          >
            {isMobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>
        </div>

        <div 
          className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out ${
            isMobileMenuOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
          }`}
        >
          <div 
            className={`py-6 px-4 border-t rounded-b-lg ${
              !isScrolled 
                ? "bg-white/20 backdrop-blur-md border-white/30" 
                : ""
            }`} 
            data-testid="mobile-menu"
          >
            <div className="flex flex-col gap-4">
              {navItems.map((item, index) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => scrollToSection(e, item.href)}
                  className={`text-sm font-medium transition-all duration-200 hover:translate-x-1 ${
                    !isScrolled 
                      ? "text-white hover:text-white/80" 
                      : "text-foreground hover:text-primary"
                  }`}
                  style={{
                    animation: isMobileMenuOpen ? `slideIn 0.3s ease-out ${index * 0.05}s both` : 'none'
                  }}
                  data-testid={`link-mobile-${item.label.toLowerCase()}`}
                >
                  {item.label}
                </a>
              ))}
              <Button 
                variant="default" 
                className="transition-all duration-200 mt-2"
                onClick={handleGetQuote}
                style={{
                  animation: isMobileMenuOpen ? `slideIn 0.3s ease-out ${navItems.length * 0.05}s both` : 'none'
                }}
                data-testid="button-mobile-quote"
              >
                Get a Quote
              </Button>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}
