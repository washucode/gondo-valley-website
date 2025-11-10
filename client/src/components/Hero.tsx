import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Leaf, Award, Globe } from "lucide-react";
import heroImage from "@assets/b61686dc-fd45-4dc9-a5f4-e7fddcba13a1_1762779743227.jpg";
import logoImage from "@assets/gondo Valley_1762777848274.png";

export default function Hero() {
  const scrollToSection = (sectionId: string) => {
    const element = document.querySelector(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden" data-testid="section-hero">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${heroImage})` }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/50 to-black/70" />
      
      <div className="relative z-10 container mx-auto px-4 py-24 text-center text-white">
        <img src={logoImage} alt="Gondo Valley Logo" className="h-32 w-32 mx-auto mb-8" data-testid="img-logo" />
        
        <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight" data-testid="text-hero-title">
          Premium Organic Fruits<br />from the Heart of Kenya
        </h1>
        
        <p className="text-xl md:text-2xl mb-8 text-white/90 max-w-3xl mx-auto" data-testid="text-hero-subtitle">
          Home of premium passion fruits - where lush hilly landscapes meet sustainable farming excellence in the heart of Kenya
        </p>

        <div className="flex flex-wrap gap-4 justify-center mb-12">
          <Badge variant="outline" className="bg-primary/20 backdrop-blur-md border-primary/30 text-white px-6 py-2 text-base shadow-lg" data-testid="badge-certified">
            <Award className="h-4 w-4 mr-2" />
            Certified Organic
          </Badge>
          <Badge variant="outline" className="bg-white/10 backdrop-blur-md border-white/20 text-white px-6 py-2 text-base" data-testid="badge-sustainable">
            <Leaf className="h-4 w-4 mr-2" />
            100% Sustainable
          </Badge>
          <Badge variant="outline" className="bg-white/10 backdrop-blur-md border-white/20 text-white px-6 py-2 text-base" data-testid="badge-export">
            <Globe className="h-4 w-4 mr-2" />
            Export Quality
          </Badge>
        </div>

        <div className="flex flex-wrap gap-4 justify-center">
          <Button
            size="lg"
            variant="default"
            onClick={() => scrollToSection("#products")}
            className="text-lg px-8"
            data-testid="button-view-products"
          >
            View Our Products
          </Button>
          <Button
            size="lg"
            variant="outline"
            onClick={() => scrollToSection("#contact")}
            className="text-lg px-8 bg-white/10 backdrop-blur-md border-white/30 text-white hover:bg-white/20"
            data-testid="button-contact"
          >
            Contact Us
          </Button>
        </div>
      </div>
    </section>
  );
}
