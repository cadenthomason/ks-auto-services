import { siteConfig } from "@/config/site.config";
import { Link } from "wouter";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { PageHeader } from "@/components/ui/PageHeader";
import { CTASection } from "@/components/sections/CTASection";

export default function Services() {
  return (
    <div className="min-h-screen">
      <PageHeader 
        title="Our Services" 
        description="Comprehensive, honest, and reliable automotive repair for all makes and models."
        // mechanic working under car
        image="https://images.unsplash.com/photo-1504222490345-c075b6008014?w=1920&h=600&fit=crop"
      />

      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {siteConfig.services.map((service) => {
            const Icon = service.icon;
            return (
              <Link key={service.slug} href={`/services/${service.slug}`}>
                <Card className="h-full bg-secondary/20 border-white/5 hover:border-primary/50 hover:bg-secondary/40 transition-all duration-300 group cursor-pointer">
                  <CardContent className="p-8 flex flex-col h-full">
                    <div className="mb-6 p-4 bg-background rounded-2xl w-fit group-hover:bg-primary/10 transition-colors">
                      <Icon className="w-8 h-8 text-primary" />
                    </div>
                    <h2 className="text-2xl font-bold text-white mb-4 font-display">{service.title}</h2>
                    <p className="text-zinc-400 mb-8 flex-grow">{service.description}</p>
                    
                    <div className="space-y-3 mb-8">
                      <div className="flex items-center text-sm text-zinc-300">
                        <CheckCircle2 className="w-4 h-4 text-primary mr-2" /> Free initial inspection
                      </div>
                      <div className="flex items-center text-sm text-zinc-300">
                        <CheckCircle2 className="w-4 h-4 text-primary mr-2" /> Guaranteed parts
                      </div>
                    </div>

                    <div className="flex items-center text-primary font-medium mt-auto group-hover:translate-x-2 transition-transform">
                      View details <ArrowRight className="w-4 h-4 ml-2" />
                    </div>
                  </CardContent>
                </Card>
              </Link>
            )
          })}
        </div>
      </section>

      <CTASection />
    </div>
  );
}
