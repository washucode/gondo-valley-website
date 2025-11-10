import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CheckCircle2 } from "lucide-react";
import avocadoImage from "@assets/generated_images/Organic_avocados_product_shot_5a43fbd9.png";
import passionImage from "@assets/generated_images/Organic_passion_fruits_product_0b63dda8.png";
import appleImage from "@assets/generated_images/Organic_apples_product_shot_a8e8b8c7.png";
import bananaImage from "@assets/generated_images/Organic_bananas_product_shot_171d2f04.png";
import greenOnionImage from "@assets/generated_images/Organic_green_onions_product_c3b0497a.png";

const products = [
  {
    name: "Passion Fruits",
    image: passionImage,
    description: "Our flagship product - vibrant, aromatic passion fruits bursting with tropical flavor and exceptional nutritional value. Grown in the perfect climate of Gondo Valley's hilly terrain, these premium passion fruits are renowned for their intense flavor, high juice content, and rich vitamin profile. Harvested at peak ripeness for export markets worldwide.",
    features: ["Export Grade A", "High Juice Content", "Rich Vitamin C", "Sweet & Tangy", "Year-Round Availability"],
    highlight: true,
  },
  {
    name: "Hass Avocados",
    image: avocadoImage,
    description: "Premium Hass avocados with buttery texture and rich flavor. We've begun cultivating avocados in Gondo Valley and are scaling up production to meet export standards.",
    features: ["Growing Operation", "Organic Cultivation", "Hand-Picked", "Quality Focus"],
  },
  {
    name: "Organic Apples",
    image: appleImage,
    description: "Crisp, juicy apples grown in ideal highland conditions of the valley",
    features: ["Crisp Texture", "Natural Sweetness", "Chemical-Free"],
  },
  {
    name: "Organic Bananas",
    image: bananaImage,
    description: "Naturally sweet bananas from sustainable plantations in the lush valley",
    features: ["Rich Flavor", "Perfect Ripeness", "Nutrient Dense"],
  },
  {
    name: "Fresh Vegetables",
    image: greenOnionImage,
    description: "A diverse selection of premium organic vegetables grown in our fertile valley soil. Our vegetable range includes carrots, broccoli, green onions (scallions), leafy greens, and sweet potatoes - all cultivated using sustainable farming practices.",
    features: ["Carrots", "Broccoli", "Green Onions", "Leafy Greens", "Sweet Potatoes"],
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
            Premium Organic Fruits & Vegetables
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto" data-testid="text-products-subtitle">
            From our flagship Hass avocados to fresh vegetables - sustainably grown, carefully harvested, and export-ready for global markets
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {products.map((product, index) => (
            <Card
              key={product.name}
              className={`overflow-hidden hover-elevate active-elevate-2 transition-all cursor-pointer ${
                product.highlight ? "ring-2 ring-primary shadow-xl" : ""
              }`}
              data-testid={`card-product-${index}`}
            >
              <div className={`aspect-[4/3] overflow-hidden ${
                product.highlight ? "bg-gradient-to-br from-primary/10 via-primary/5 to-accent/10" : "bg-muted"
              }`}>
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover"
                  data-testid={`img-product-${index}`}
                />
              </div>
              <CardContent className={`p-6 ${
                product.highlight ? "bg-gradient-to-b from-primary/5 to-transparent" : ""
              }`}>
                <div className="flex items-center gap-2 mb-2">
                  <h3 className="text-xl font-bold" data-testid={`text-product-name-${index}`}>
                    {product.name}
                  </h3>
                  {product.highlight && (
                    <Badge variant="default" className="text-xs">
                      In Harvest
                    </Badge>
                  )}
                </div>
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
