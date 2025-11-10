import { Leaf, Facebook, Instagram, Linkedin, Mail } from "lucide-react";
import logoImage from "@assets/gondo Valley_1762777848274.png";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const scrollToSection = (sectionId: string) => {
    const element = document.querySelector(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer className="bg-card border-t" data-testid="footer">
      <div className="container mx-auto px-4 py-12">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <img src={logoImage} alt="Gondo Valley" className="h-12 w-12" />
              <span className="font-bold text-lg">Gondo Valley</span>
            </div>
            <p className="text-muted-foreground text-sm leading-relaxed" data-testid="text-footer-tagline">
              Premium organic fruits from sustainable farms in Muranga, Kenya
            </p>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <a
                  href="#products"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection("#products");
                  }}
                  className="text-sm text-muted-foreground hover:text-primary transition-colors"
                  data-testid="link-footer-products"
                >
                  Products
                </a>
              </li>
              <li>
                <a
                  href="#about"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection("#about");
                  }}
                  className="text-sm text-muted-foreground hover:text-primary transition-colors"
                  data-testid="link-footer-about"
                >
                  About Us
                </a>
              </li>
              <li>
                <a
                  href="#sustainability"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection("#sustainability");
                  }}
                  className="text-sm text-muted-foreground hover:text-primary transition-colors"
                  data-testid="link-footer-sustainability"
                >
                  Sustainability
                </a>
              </li>
              <li>
                <a
                  href="#contact"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection("#contact");
                  }}
                  className="text-sm text-muted-foreground hover:text-primary transition-colors"
                  data-testid="link-footer-contact"
                >
                  Contact
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Our Commitment</h3>
            <ul className="space-y-2">
              <li className="flex items-center gap-2">
                <Leaf className="h-4 w-4 text-primary" />
                <span className="text-sm text-muted-foreground">100% Organic</span>
              </li>
              <li className="flex items-center gap-2">
                <Leaf className="h-4 w-4 text-primary" />
                <span className="text-sm text-muted-foreground">Zero Chemicals</span>
              </li>
              <li className="flex items-center gap-2">
                <Leaf className="h-4 w-4 text-primary" />
                <span className="text-sm text-muted-foreground">Sustainable Farming</span>
              </li>
              <li className="flex items-center gap-2">
                <Leaf className="h-4 w-4 text-primary" />
                <span className="text-sm text-muted-foreground">Indigenous Preservation</span>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Connect With Us</h3>
            <div className="flex gap-4 mb-6">
              <a
                href="#"
                className="h-10 w-10 rounded-md bg-muted flex items-center justify-center hover-elevate active-elevate-2 transition-colors"
                data-testid="link-facebook"
                aria-label="Facebook"
              >
                <Facebook className="h-5 w-5" />
              </a>
              <a
                href="#"
                className="h-10 w-10 rounded-md bg-muted flex items-center justify-center hover-elevate active-elevate-2 transition-colors"
                data-testid="link-instagram"
                aria-label="Instagram"
              >
                <Instagram className="h-5 w-5" />
              </a>
              <a
                href="#"
                className="h-10 w-10 rounded-md bg-muted flex items-center justify-center hover-elevate active-elevate-2 transition-colors"
                data-testid="link-linkedin"
                aria-label="LinkedIn"
              >
                <Linkedin className="h-5 w-5" />
              </a>
              <a
                href="mailto:info@gondovalley.co.ke"
                className="h-10 w-10 rounded-md bg-muted flex items-center justify-center hover-elevate active-elevate-2 transition-colors"
                data-testid="link-email"
                aria-label="Email"
              >
                <Mail className="h-5 w-5" />
              </a>
            </div>
            <p className="text-sm text-muted-foreground">
              info@gondovalley.co.ke
            </p>
          </div>
        </div>

        <div className="border-t pt-8 text-center">
          <p className="text-sm text-muted-foreground" data-testid="text-copyright">
            © {currentYear} Gondo Valley Fruits Ltd. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
