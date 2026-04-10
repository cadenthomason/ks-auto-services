import { PageHeader } from "@/components/ui/PageHeader";
import { siteConfig } from "@/config/site.config";
import { CheckCircle2 } from "lucide-react";
import { CTASection } from "@/components/sections/CTASection";
import logoImg from "@assets/Gemini_Generated_Image_tdvdq1tdvdq1tdvd_1775186012438.png";

export default function About() {
  return (
    <div className="min-h-screen">
      <PageHeader 
        title={`About ${siteConfig.name}`}
        description="Serving the Norman community with integrity, expertise, and a passion for automotive excellence."
        // mechanic shop interior
        image="https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?w=1920&h=600&fit=crop"
      />

      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <div className="mb-8">
              <img
                src={logoImg}
                alt={siteConfig.name}
                className="h-16 w-auto object-contain mix-blend-screen"
              />
            </div>
            <h2 className="text-3xl md:text-4xl font-display font-bold text-white mb-6">
              Not Just Mechanics. <br/><span className="text-primary">Automotive Problem Solvers.</span>
            </h2>
            <div className="space-y-6 text-zinc-400 text-lg leading-relaxed">
              <p>
                Founded on the principles of honesty and technical excellence, K & S Auto Services has grown to become Norman's premier independent auto repair facility.
              </p>
              <p>
                We understand that bringing your car to the shop can be stressful. Our mission is to change that narrative by providing transparent diagnostics, clear explanations, and fair pricing. We don't just fix cars; we build relationships with our clients based on trust.
              </p>
              <p>
                Our facility is equipped with the latest diagnostic technology, allowing us to accurately service modern, complex vehicles as effectively as the dealership—often at a significantly lower cost.
              </p>
            </div>
            
            <div className="mt-10 grid grid-cols-2 gap-4">
              {['Experienced Technicians', 'Latest Technology', 'Honest Pricing', 'Fast Turnaround'].map(item => (
                <div key={item} className="flex items-center text-white font-medium">
                  <CheckCircle2 className="w-5 h-5 text-primary mr-3" />
                  {item}
                </div>
              ))}
            </div>
          </div>
          
          <div className="relative">
            {/* mechanic working */}
            <img 
              src="https://images.unsplash.com/photo-1530046339160-ce3e530c7d2f?w=800&h=1000&fit=crop" 
              alt="Mechanic working in shop" 
              className="rounded-2xl shadow-2xl"
            />
            <div className="absolute -bottom-8 -left-8 bg-zinc-900 border border-white/10 p-6 rounded-2xl shadow-xl hidden md:block">
              <p className="text-4xl font-display font-bold text-primary mb-1">15+</p>
              <p className="text-zinc-400 font-medium">Years Experience</p>
            </div>
          </div>
        </div>
      </section>

      <CTASection />
    </div>
  );
}
