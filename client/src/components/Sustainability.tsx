import { Card, CardContent } from "@/components/ui/card";
import { TreePine, Sprout, ShieldCheck, Droplet } from "lucide-react";

const practices = [
  {
    icon: TreePine,
    title: "Indigenous Tree Preservation",
    description: "We protect and nurture native tree species that have graced this land for generations, maintaining biodiversity and ecological balance.",
  },
  {
    icon: Sprout,
    title: "Safe Organic Fertilizers",
    description: "Only natural, organic fertilizers are used to enrich our soil, ensuring nutrient-dense fruits without harmful residues.",
  },
  {
    icon: ShieldCheck,
    title: "Zero Chemical Commitment",
    description: "Absolutely no synthetic pesticides, herbicides, or chemicals touch our land or produce - guaranteed pure and natural.",
  },
  {
    icon: Droplet,
    title: "Sustainable Water Management",
    description: "The valley's natural river provides irrigation through eco-friendly systems that conserve water and protect our ecosystem.",
  },
];

export default function Sustainability() {
  return (
    <section id="sustainability" className="py-24 bg-muted/30" data-testid="section-sustainability">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4" data-testid="text-sustainability-title">
            Sustainable Farming Practices
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto" data-testid="text-sustainability-subtitle">
            Our commitment to the environment is as strong as our commitment to quality
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {practices.map((practice, index) => (
            <Card key={practice.title} className="hover-elevate" data-testid={`card-practice-${index}`}>
              <CardContent className="p-8">
                <div className="flex gap-6">
                  <div className="flex-shrink-0">
                    <div className="h-14 w-14 rounded-lg bg-primary/10 flex items-center justify-center" data-testid={`icon-practice-${index}`}>
                      <practice.icon className="h-7 w-7 text-primary" />
                    </div>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-3" data-testid={`text-practice-title-${index}`}>
                      {practice.title}
                    </h3>
                    <p className="text-muted-foreground leading-relaxed" data-testid={`text-practice-description-${index}`}>
                      {practice.description}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
