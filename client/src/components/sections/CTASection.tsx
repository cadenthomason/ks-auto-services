import { Button } from "@/components/ui/button";
import { Phone } from "lucide-react";
import { siteConfig } from "@/config/site.config";
import { motion } from "framer-motion";

export function CTASection() {
  return (
    <section className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-primary/10" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/20 rounded-full blur-[120px] opacity-50" />
      
      <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-3xl md:text-5xl font-display font-bold text-white mb-6">
            Ready to get your vehicle back on the road?
          </h2>
          <p className="text-xl text-zinc-300 mb-10 text-balance">
            Don't ignore that warning light or strange noise. Call us today and our team will get you in as soon as possible.
          </p>
          <a href={`tel:${siteConfig.phone.replace(/[^0-9]/g, '')}`} data-testid="link-cta-call">
            <Button size="lg" className="h-14 px-10 text-xl bg-primary font-bold text-primary-foreground">
              <Phone className="w-6 h-6 mr-3" />
              Call {siteConfig.phone}
            </Button>
          </a>
          <p className="mt-4 text-zinc-500 text-sm">{siteConfig.hours.display}</p>
        </motion.div>
      </div>
    </section>
  );
}
