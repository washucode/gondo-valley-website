import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CheckCircle2 } from "lucide-react";
import avocadoImage from "@assets/generated_images/Organic_avocados_product_shot_5a43fbd9.png";
import passionImage from "@assets/generated_images/Organic_passion_fruits_product_0b63dda8.png";
import appleImage from "@assets/generated_images/Organic_apples_product_shot_a8e8b8c7.png";
import bananaImage from "@assets/generated_images/Organic_bananas_product_shot_171d2f04.png";

const products = [
  {
    name: "Organic Avocados",
    image: avocadoImage,
    description: "Premium Hass and Fuerte varieties, rich in nutrients and naturally creamy",
    features: ["Export Grade", "Year-Round", "Hand-Picked"],
  },
  {
    name: "Passion Fruits",
    image: passionImage,
    description: "Vibrant, aromatic passion fruits bursting with tropical flavor",
    features: ["Sweet & Tangy", "High Vitamin C", "Peak Ripeness"],
  },
  {
    name: "Organic Apples",
    image: appleImage,
    description: "Crisp, juicy apples grown in ideal highland conditions",
    features: ["Crisp Texture", "Natural Sweetness", "Chemical-Free"],
  },
  {
    name: "Organic Bananas",
    image: bananaImage,
    description: "Naturally sweet bananas from sustainable plantations",
    features: ["Rich Flavor", "Perfect Ripeness", "Nutrient Dense"],
  },
];

export default function Products() {
  return (
    <section id="products" className="py-24" data-testid="section-products">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <Badge variant="outline" className="mb-4" data-testid="badge-products-tag">
            Our Products
          </Badge>
          <h2 className="text-4xl md:text-5xl font-bold mb-4" data-testid="text-products-title">
            Premium Organic Fruits
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto" data-testid="text-products-subtitle">
            Sustainably grown, carefully harvested, and export-ready for global markets
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto">
          {products.map((product, index) => (
            <Card
              key={product.name}
              className="overflow-hidden hover-elevate active-elevate-2 transition-all cursor-pointer"
              data-testid={`card-product-${index}`}
            >
              <div className="aspect-[4/3] overflow-hidden bg-muted">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover"
                  data-testid={`img-product-${index}`}
                />
              </div>
              <CardContent className="p-6">
                <h3 className="text-xl font-bold mb-2" data-testid={`text-product-name-${index}`}>
                  {product.name}
                </h3>
                <p className="text-muted-foreground mb-4 text-sm" data-testid={`text-product-description-${index}`}>
                  {product.description}
                </p>
                <div className="space-y-2">
                  {product.features.map((feature, featureIndex) => (
                    <div key={featureIndex} className="flex items-center gap-2" data-testid={`feature-${index}-${featureIndex}`}>
                      <CheckCircle2 className="h-4 w-4 text-primary flex-shrink-0" />
                      <span className="text-sm">{feature}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
