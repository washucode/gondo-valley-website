import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CheckCircle2 } from "lucide-react";
import avocadoImage from "@assets/generated_images/Organic_avocados_product_shot_5a43fbd9.png";
import passionImage from "@assets/generated_images/Organic_passion_fruits_product_0b63dda8.png";
import appleImage from "@assets/generated_images/Organic_apples_product_shot_a8e8b8c7.png";
import bananaImage from "@assets/generated_images/Organic_bananas_product_shot_171d2f04.png";
import greenOnionImage from "@assets/generated_images/Organic_green_onions_product_c3b0497a.png";
import broccoliImage from "@assets/generated_images/Organic_broccoli_product_shot_192c4b74.png";

const products = [
  {
    name: "Passion Fruits",
    image: passionImage,
    description: "Our flagship product - vibrant, aromatic passion fruits bursting with tropical flavor and exceptional nutritional value. Grown in the perfect climate of Gondo Valley's hilly terrain, these premium passion fruits are renowned for their intense flavor, high juice content, and rich vitamin profile. Harvested at peak ripeness for export markets worldwide.",
    features: ["Export Grade A", "High Juice Content", "Rich Vitamin C", "Sweet & Tangy", "Year-Round Availability"],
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
    name: "Green Onions",
    image: greenOnionImage,
    description: "Fresh, crisp green onions (scallions) with vibrant color and mild flavor, perfect for culinary use",
    features: ["Farm Fresh", "Crisp & Tender", "Rich in Vitamins"],
  },
  {
    name: "Organic Broccoli",
    image: broccoliImage,
    description: "Premium broccoli heads with tight, dark green florets grown in nutrient-rich soil",
    features: ["Dense Florets", "High Nutrition", "Peak Freshness"],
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
