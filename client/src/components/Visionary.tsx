import { Card } from "@/components/ui/card";
import { Quote } from "lucide-react";
import visionaryImage1 from "@assets/21670c4a-23dd-4f54-bcca-6a46c9533c7b_1762779614386.jpg";
import visionaryImage2 from "@assets/038ef562-0597-4bf4-a2c7-074bde5c5b42_1762779630835.jpg";

export default function Visionary() {
  return (
    <section id="visionary" className="py-24" data-testid="section-visionary">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <Card className="overflow-hidden">
            <div className="grid md:grid-cols-2 gap-0">
              <div className="md:aspect-auto overflow-hidden bg-muted">
                <div className="grid grid-cols-1 h-full">
                  <img
                    src={visionaryImage1}
                    alt="Daniel Muraya inspecting passion fruit trees"
                    className="w-full h-full object-cover"
                    data-testid="img-visionary-1"
                  />
                </div>
              </div>
              
              <div className="p-12 flex flex-col justify-center">
                <Quote className="h-12 w-12 text-primary mb-6" data-testid="icon-quote" />
                
                <blockquote className="text-2xl md:text-3xl font-semibold mb-8 leading-relaxed" data-testid="text-visionary-quote">
                  "Our vision is to prove that farming can be both profitable and sustainable, preserving our land for future generations while feeding the world with nature's finest."
                </blockquote>
                
                <div className="border-l-4 border-primary pl-6">
                  <h3 className="text-2xl font-bold mb-2" data-testid="text-visionary-name">
                    Daniel Muraya
                  </h3>
                  <p className="text-lg text-muted-foreground mb-4" data-testid="text-visionary-title">
                    Founder & Visionary, Gondo Valley Fruits Ltd
                  </p>
                  <p className="text-muted-foreground leading-relaxed" data-testid="text-visionary-bio">
                    With decades of experience in sustainable agriculture, Daniel Muraya has transformed Gondo Valley into a beacon of organic farming excellence. His unwavering commitment to chemical-free practices and indigenous tree preservation has set new standards for environmental stewardship in Kenya's agricultural sector.
                  </p>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
}
