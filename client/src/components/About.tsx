import { Card } from "@/components/ui/card";
import { MapPin, Waves, TreeDeciduous } from "lucide-react";
import valleyImage from "@assets/fca2c993-60ff-48b0-a779-ffbe101ea64a_1762779743227.jpg";
import treesImage from "@assets/3bfd9c13-2626-4ef4-ab99-e81afb88481a_1762779743227.jpg";

export default function About() {
  return (
    <section id="about" className="py-16 md:py-24 bg-muted/30" data-testid="section-about">
      <div className="container mx-auto px-4">
        {/* Mobile-optimized header */}
        <div className="text-center mb-8 md:mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-3 md:mb-4" data-testid="text-about-title">
            Welcome to Gondo Valley
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto px-4" data-testid="text-about-subtitle">
            A place where nature's beauty meets agricultural excellence
          </p>
        </div>

        {/* Mobile-first layout */}
        <div className="max-w-6xl mx-auto">
          {/* Hero images for mobile - full width */}
          <div className="md:hidden space-y-4 mb-8">
            <div className="relative overflow-hidden rounded-xl shadow-lg" data-testid="img-valley-landscape-mobile">
              <img 
                src={valleyImage} 
                alt="Gondo Valley's lush hilly landscape with indigenous trees" 
                className="w-full h-64 object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                <h3 className="font-bold text-xl mb-1">The Valley</h3>
                <p className="text-sm text-white/90">Rolling hills & pristine landscapes</p>
              </div>
            </div>
            <div className="relative overflow-hidden rounded-xl shadow-lg" data-testid="img-indigenous-trees-mobile">
              <img 
                src={treesImage} 
                alt="Indigenous trees preserved in Gondo Valley" 
                className="w-full h-64 object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                <h3 className="font-bold text-xl mb-1">Our Heritage</h3>
                <p className="text-sm text-white/90">Indigenous trees preserved</p>
              </div>
            </div>
          </div>

          {/* Content grid - desktop */}
          <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
            <div className="space-y-6">
              <p className="text-base md:text-lg leading-relaxed" data-testid="text-about-description">
                Nestled in the heart of Muranga, Kenya, Gondo Valley is more than just a farm - it's a testament to the harmony between sustainable agriculture and nature's pristine beauty. Our valley is a lush, green paradise set among rolling hills, where the land is divided by a gentle river flowing through its lowest point, creating two distinct yet equally fertile farming zones across the hilly terrain.
              </p>
              
              <p className="text-base md:text-lg leading-relaxed" data-testid="text-about-heritage">
                The valley's rich African heritage is preserved through our commitment to maintaining indigenous trees alongside our fruit orchards. This unique landscape provides the perfect microclimate for growing premium organic fruits that carry the authentic taste of Kenya.
              </p>

              {/* Info cards - mobile optimized */}
              <div className="grid grid-cols-3 gap-3 md:gap-4 pt-4 md:pt-6">
                <Card className="p-4 md:p-6 text-center hover-elevate" data-testid="card-location">
                  <MapPin className="h-6 w-6 md:h-8 md:w-8 mx-auto mb-2 md:mb-3 text-primary" />
                  <h3 className="font-semibold text-xs md:text-base mb-1">Location</h3>
                  <p className="text-xs md:text-sm text-muted-foreground hidden md:block">Muranga, Kenya</p>
                  <p className="text-xs text-muted-foreground md:hidden">Muranga</p>
                </Card>
                
                <Card className="p-4 md:p-6 text-center hover-elevate" data-testid="card-river">
                  <Waves className="h-6 w-6 md:h-8 md:w-8 mx-auto mb-2 md:mb-3 text-primary" />
                  <h3 className="font-semibold text-xs md:text-base mb-1">River</h3>
                  <p className="text-xs md:text-sm text-muted-foreground hidden md:block">Fresh Water Source</p>
                  <p className="text-xs text-muted-foreground md:hidden">Natural</p>
                </Card>
                
                <Card className="p-4 md:p-6 text-center hover-elevate" data-testid="card-trees">
                  <TreeDeciduous className="h-6 w-6 md:h-8 md:w-8 mx-auto mb-2 md:mb-3 text-primary" />
                  <h3 className="font-semibold text-xs md:text-base mb-1">Trees</h3>
                  <p className="text-xs md:text-sm text-muted-foreground hidden md:block">Preserved Heritage</p>
                  <p className="text-xs text-muted-foreground md:hidden">Heritage</p>
                </Card>
              </div>
            </div>

            {/* Desktop images */}
            <div className="hidden md:block space-y-4">
              <div className="aspect-[4/3] overflow-hidden rounded-lg shadow-lg" data-testid="img-valley-landscape">
                <img 
                  src={valleyImage} 
                  alt="Gondo Valley's lush hilly landscape with indigenous trees" 
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="aspect-[4/3] overflow-hidden rounded-lg shadow-lg" data-testid="img-indigenous-trees">
                <img 
                  src={treesImage} 
                  alt="Indigenous trees preserved in Gondo Valley" 
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
