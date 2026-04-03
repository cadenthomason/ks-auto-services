import { Link } from "wouter";
import { siteConfig } from "@/config/site.config";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowRight, Star, Shield, Clock, Gavel, CheckCircle2, Phone } from "lucide-react";
import { CTASection } from "@/components/sections/CTASection";
import { motion } from "framer-motion";

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* HERO SECTION */}
      <section className="relative min-h-[90vh] flex items-center pt-20">
        <div className="absolute inset-0 z-0">
          {/* landing page hero mechanic repairing car engine */}
          <img 
            src="https://images.unsplash.com/photo-1487754180451-c456f719a1fc?w=1920&h=1080&fit=crop" 
            alt="Mechanic working on car engine" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-background/80 lg:bg-background/60" />
          <div className="absolute inset-0 bg-gradient-to-r from-background via-background/90 to-transparent" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="max-w-3xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/20 border border-primary/30 text-primary text-sm font-semibold mb-6">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
                </span>
                Norman's Trusted Auto Experts
              </div>
              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-display font-bold text-white leading-tight mb-6">
                Expert Auto Repair You Can <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-orange-500">Trust.</span>
              </h1>
              <p className="text-lg sm:text-xl text-zinc-300 mb-10 max-w-2xl leading-relaxed">
                From simple oil changes to complex engine diagnostics, K&S Auto provides dealer-level service without the dealer price tag.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <a href={`tel:${siteConfig.phone.replace(/[^0-9]/g, '')}`}>
                  <Button size="lg" className="h-14 px-8 text-lg bg-primary text-primary-foreground shadow-lg shadow-primary/25 hover:-translate-y-0.5 transition-transform">
                    <Phone className="w-5 h-5 mr-2" />
                    Call to Schedule
                  </Button>
                </a>
                <Link href="/services">
                  <Button size="lg" variant="outline" className="h-14 px-8 text-lg border-white/20 text-white hover:bg-white/10 hover:-translate-y-0.5 transition-transform backdrop-blur-sm">
                    View All Services
                  </Button>
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* SOCIAL PROOF / BENEFITS STRIP */}
      <section className="border-y border-white/5 bg-secondary/50 backdrop-blur-sm relative z-20 -mt-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: Shield, title: "Honest Pricing", desc: "No hidden fees, ever." },
              { icon: Gavel, title: "Expert Technicians", desc: "Years of experience." },
              { icon: Clock, title: "Fast Turnaround", desc: "Get back on the road." }
            ].map((benefit, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="flex items-center gap-4"
              >
                <div className="p-3 bg-primary/10 rounded-xl">
                  <benefit.icon className="w-8 h-8 text-primary" />
                </div>
                <div>
                  <h3 className="font-display font-bold text-white text-lg">{benefit.title}</h3>
                  <p className="text-zinc-400">{benefit.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* SERVICES PREVIEW */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-display font-bold text-white mb-4">Our Services</h2>
            <p className="text-zinc-400 max-w-2xl mx-auto">Comprehensive automotive care for all makes and models.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {siteConfig.services.slice(0, 6).map((service, index) => {
              const Icon = service.icon;
              return (
                <motion.div
                  key={service.slug}
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.05 }}
                >
                  <Link href={`/services/${service.slug}`}>
                    <Card className="h-full bg-secondary/30 border-white/5 hover:border-primary/50 hover:bg-secondary/50 transition-all duration-300 group cursor-pointer overflow-hidden">
                      <CardContent className="p-8">
                        <div className="mb-6 p-4 bg-background rounded-2xl w-fit group-hover:scale-110 transition-transform duration-300 shadow-lg">
                          <Icon className="w-8 h-8 text-primary" />
                        </div>
                        <h3 className="text-xl font-bold text-white mb-3 font-display">{service.title}</h3>
                        <p className="text-zinc-400 mb-6 line-clamp-2">{service.description}</p>
                        <div className="flex items-center text-primary font-medium group-hover:translate-x-2 transition-transform">
                          Learn more <ArrowRight className="w-4 h-4 ml-2" />
                        </div>
                      </CardContent>
                    </Card>
                  </Link>
                </motion.div>
              );
            })}
          </div>
          
          <div className="mt-12 text-center">
            <Link href="/services">
              <Button variant="ghost" className="text-zinc-300 hover:text-white">
                View complete service list <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="py-24 bg-zinc-950 border-y border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-display font-bold text-white mb-4">How It Works</h2>
            <p className="text-zinc-400 max-w-2xl mx-auto">Getting your car fixed shouldn't be complicated.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 relative">
            <div className="hidden md:block absolute top-12 left-[15%] right-[15%] h-0.5 bg-gradient-to-r from-transparent via-primary/50 to-transparent" />
            
            {[
              { step: "01", title: "Call Us", desc: "Give us a call and we'll set up a convenient appointment time." },
              { step: "02", title: "Diagnose", desc: "We inspect your vehicle and provide a transparent quote." },
              { step: "03", title: "Repair", desc: "We fix it right the first time and get you back on the road." }
            ].map((item, i) => (
              <div key={i} className="relative text-center">
                <div className="w-24 h-24 mx-auto bg-background border-4 border-zinc-900 rounded-full flex items-center justify-center mb-6 relative z-10 shadow-xl">
                  <span className="font-display font-bold text-3xl text-primary">{item.step}</span>
                </div>
                <h3 className="text-2xl font-bold text-white mb-3 font-display">{item.title}</h3>
                <p className="text-zinc-400">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <div>
              <h2 className="text-3xl md:text-5xl font-display font-bold text-white mb-4">Trusted by Norman.</h2>
              <p className="text-zinc-400 max-w-2xl">Don't just take our word for it. Here's what our community says.</p>
            </div>
            <div className="flex items-center gap-2">
              <div className="flex">
                {[1,2,3,4,5].map(i => <Star key={i} className="w-6 h-6 fill-primary text-primary" />)}
              </div>
              <span className="text-white font-bold font-display ml-2">5.0 Average</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {siteConfig.testimonials.map((t, i) => (
              <Card key={i} className="bg-secondary/30 border-white/5">
                <CardContent className="p-8">
                  <div className="flex mb-4">
                    {[...Array(t.rating)].map((_, j) => (
                      <Star key={j} className="w-4 h-4 fill-primary text-primary" />
                    ))}
                  </div>
                  <p className="text-zinc-300 mb-6 italic">"{t.text}"</p>
                  <div>
                    <p className="font-bold text-white">{t.name}</p>
                    <p className="text-sm text-zinc-500">{t.role}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </div>
  );
}
