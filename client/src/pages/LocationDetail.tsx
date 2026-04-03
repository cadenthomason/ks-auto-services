import { useRoute, Link } from "wouter";
import { siteConfig } from "@/config/site.config";
import { Button } from "@/components/ui/button";
import { ArrowLeft, MapPin, Phone, Clock, CheckCircle2, Navigation } from "lucide-react";
import { CTASection } from "@/components/sections/CTASection";

export default function LocationDetail() {
  const [, params] = useRoute("/locations/:slug");
  const slug = params?.slug;
  
  const location = siteConfig.locations.find(l => l.slug === slug);

  if (!location) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center text-center px-4">
        <h1 className="text-4xl font-display font-bold mb-4">Location Not Found</h1>
        <Link href="/locations">
          <Button variant="outline"><ArrowLeft className="w-4 h-4 mr-2"/> Back to Locations</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-32 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link href="/locations" className="inline-flex items-center text-zinc-400 hover:text-primary mb-8 transition-colors">
          <ArrowLeft className="w-4 h-4 mr-2" /> Back to locations
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <MapPin className="w-8 h-8 text-primary" />
              <h1 className="text-4xl md:text-5xl font-display font-bold text-white">{location.name}</h1>
            </div>
            
            <p className="text-xl text-zinc-400 mb-10">Your trusted local auto repair experts.</p>

            <div className="bg-secondary/30 rounded-2xl p-8 border border-white/5 space-y-6 mb-10">
              <div className="flex items-start">
                <MapPin className="w-6 h-6 text-primary mr-4 shrink-0 mt-1" />
                <div>
                  <h3 className="text-white font-bold mb-1">Address</h3>
                  <p className="text-zinc-400">{location.address}</p>
                </div>
              </div>
              <div className="flex items-center">
                <Phone className="w-6 h-6 text-primary mr-4 shrink-0" />
                <div>
                  <h3 className="text-white font-bold mb-1">Phone</h3>
                  <a href={`tel:${location.phone.replace(/[^0-9]/g, '')}`} className="text-zinc-400 hover:text-primary">
                    {location.phone}
                  </a>
                </div>
              </div>
              <div className="flex items-start">
                <Clock className="w-6 h-6 text-primary mr-4 shrink-0 mt-1" />
                <div>
                  <h3 className="text-white font-bold mb-2">Hours</h3>
                  <div className="space-y-1">
                    {siteConfig.hours.detailed.map((h, i) => (
                      <div key={i} className="flex justify-between w-48 text-zinc-400 text-sm">
                        <span>{h.day}</span>
                        <span>{h.hours}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="flex gap-4">
              <a href={siteConfig.address.mapLink} target="_blank" rel="noreferrer" className="flex-1">
                <Button size="lg" className="w-full bg-primary hover:bg-primary/90 text-white">
                  <Navigation className="w-5 h-5 mr-2" /> Get Directions
                </Button>
              </a>
              <a href={`tel:${siteConfig.phone.replace(/[^0-9]/g, '')}`} className="flex-1">
                <Button size="lg" variant="outline" className="w-full border-zinc-700 hover:bg-zinc-800">
                  Call to Book
                </Button>
              </a>
            </div>
          </div>

          <div>
            {/* Amenities */}
            <div className="mb-12">
              <h3 className="text-2xl font-display font-bold text-white mb-6">Shop Amenities</h3>
              <div className="grid grid-cols-2 gap-4">
                {location.features.map((feature, i) => (
                  <div key={i} className="flex items-center text-zinc-300 bg-zinc-900/50 p-4 rounded-xl border border-white/5">
                    <CheckCircle2 className="w-5 h-5 text-primary mr-3" />
                    {feature}
                  </div>
                ))}
              </div>
            </div>

            {/* Map Placeholder */}
            <div className="w-full h-[400px] bg-zinc-900 rounded-2xl border border-white/5 flex items-center justify-center relative overflow-hidden group">
              <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1524661135-423995f22d0b?w=800&fit=crop')] opacity-20 bg-cover bg-center" />
              <div className="relative z-10 text-center p-6 backdrop-blur-sm bg-black/40 rounded-xl border border-white/10 group-hover:scale-105 transition-transform">
                <MapPin className="w-10 h-10 text-primary mx-auto mb-3 animate-bounce" />
                <h4 className="text-white font-bold mb-2">View on Google Maps</h4>
                <a href={siteConfig.address.mapLink} target="_blank" rel="noreferrer" className="text-primary hover:underline text-sm font-medium">
                  Click to open map
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <div className="mt-20">
        <CTASection />
      </div>
    </div>
  );
}
