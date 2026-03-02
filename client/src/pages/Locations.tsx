import { siteConfig } from "@/config/site.config";
import { Link } from "wouter";
import { Card, CardContent } from "@/components/ui/card";
import { MapPin, Phone, Clock, ArrowRight } from "lucide-react";
import { PageHeader } from "@/components/ui/PageHeader";

export default function Locations() {
  return (
    <div className="min-h-screen">
      <PageHeader 
        title="Our Locations" 
        description="Find a K & S Auto Services center near you."
      />

      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {siteConfig.locations.map((loc) => (
            <Link key={loc.slug} href={`/locations/${loc.slug}`}>
              <Card className="h-full bg-secondary/30 border-white/5 hover:border-primary/50 transition-all duration-300 group cursor-pointer relative overflow-hidden">
                {loc.isPrimary && (
                  <div className="absolute top-0 right-0 bg-primary text-white text-xs font-bold px-3 py-1 rounded-bl-lg">
                    Main HQ
                  </div>
                )}
                <CardContent className="p-8">
                  <div className="mb-6 p-4 bg-primary/10 rounded-2xl w-fit">
                    <MapPin className="w-8 h-8 text-primary" />
                  </div>
                  <h2 className="text-2xl font-bold text-white mb-6 font-display">{loc.name}</h2>
                  
                  <div className="space-y-4 mb-8">
                    <div className="flex items-start text-zinc-300">
                      <MapPin className="w-5 h-5 text-zinc-500 mr-3 shrink-0 mt-0.5" />
                      <span>{loc.address}</span>
                    </div>
                    <div className="flex items-center text-zinc-300">
                      <Phone className="w-5 h-5 text-zinc-500 mr-3 shrink-0" />
                      <span>{loc.phone}</span>
                    </div>
                    <div className="flex items-start text-zinc-300">
                      <Clock className="w-5 h-5 text-zinc-500 mr-3 shrink-0 mt-0.5" />
                      <span>{siteConfig.hours.display}</span>
                    </div>
                  </div>

                  <div className="flex items-center text-primary font-medium mt-auto group-hover:translate-x-2 transition-transform">
                    Get Directions <ArrowRight className="w-4 h-4 ml-2" />
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
