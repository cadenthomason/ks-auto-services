import { useRoute, Link } from "wouter";
import { siteConfig } from "@/config/site.config";
import { Button } from "@/components/ui/button";
import { ArrowLeft, CheckCircle2 } from "lucide-react";
import { PageHeader } from "@/components/ui/PageHeader";
import { CTASection } from "@/components/sections/CTASection";

export default function ServiceDetail() {
  const [, params] = useRoute("/services/:slug");
  const slug = params?.slug;
  
  const service = siteConfig.services.find(s => s.slug === slug);

  if (!service) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center text-center px-4">
        <h1 className="text-4xl font-display font-bold mb-4">Service Not Found</h1>
        <p className="text-zinc-400 mb-8">The service you're looking for doesn't exist or has been moved.</p>
        <Link href="/services">
          <Button variant="outline"><ArrowLeft className="w-4 h-4 mr-2"/> Back to Services</Button>
        </Link>
      </div>
    );
  }

  const Icon = service.icon;

  return (
    <div className="min-h-screen">
      <div className="bg-zinc-950 pt-32 pb-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link href="/services" className="inline-flex items-center text-zinc-400 hover:text-primary mb-8 transition-colors">
            <ArrowLeft className="w-4 h-4 mr-2" /> Back to all services
          </Link>
          
          <div className="flex items-center gap-4 mb-6">
            <div className="p-4 bg-primary/10 rounded-2xl">
              <Icon className="w-10 h-10 text-primary" />
            </div>
            <h1 className="text-4xl md:text-5xl font-display font-bold text-white">{service.title}</h1>
          </div>
          <p className="text-xl text-zinc-300 leading-relaxed">
            {service.description}
          </p>
        </div>
      </div>

      <section className="py-16 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="prose prose-invert prose-lg max-w-none">
          <p className="text-zinc-300 leading-relaxed mb-8">
            {service.longDescription}
          </p>

          <div className="bg-secondary/30 border border-white/5 rounded-2xl p-8 my-12">
            <h3 className="text-2xl font-display font-bold text-white mb-6 mt-0">Why Choose Us for {service.title}?</h3>
            <ul className="space-y-4 not-prose">
              {[
                "Experienced technicians with years of hands-on expertise",
                "State-of-the-art diagnostic equipment",
                "OEM or premium aftermarket parts used exclusively",
                "Transparent pricing with no hidden fees",
                "Standard warranty on parts and labor"
              ].map((item, i) => (
                <li key={i} className="flex items-start text-zinc-300">
                  <CheckCircle2 className="w-6 h-6 text-primary mr-3 shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <CTASection />
    </div>
  );
}
