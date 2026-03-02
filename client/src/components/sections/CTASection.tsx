import { Link } from "wouter";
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
            Don't ignore that warning light or strange noise. Let our certified experts diagnose and fix the issue today.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/schedule">
              <Button size="lg" className="w-full sm:w-auto h-14 px-8 text-lg bg-primary hover:bg-primary/90 text-white font-semibold">
                Schedule Appointment
              </Button>
            </Link>
            <a href={`tel:${siteConfig.phone.replace(/[^0-9]/g, '')}`}>
              <Button size="lg" variant="outline" className="w-full sm:w-auto h-14 px-8 text-lg border-zinc-700 hover:bg-zinc-800">
                <Phone className="w-5 h-5 mr-2" />
                Call {siteConfig.phone}
              </Button>
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
