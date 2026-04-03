import { siteConfig } from "@/config/site.config";
import { Phone, Clock, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageHeader } from "@/components/ui/PageHeader";

export default function Schedule() {
  return (
    <div className="min-h-screen">
      <PageHeader
        title="Schedule Service"
        description="Ready to bring your vehicle in? Give us a call and we'll get you set up."
      />

      <section className="py-20 max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="bg-secondary/30 border border-white/5 rounded-2xl p-10 space-y-8">
          <div className="flex items-center justify-center w-20 h-20 mx-auto bg-primary/10 rounded-full">
            <Phone className="w-10 h-10 text-primary" />
          </div>

          <div>
            <h2 className="text-3xl font-display font-bold text-white mb-3">
              Call to Book an Appointment
            </h2>
            <p className="text-zinc-400 text-lg leading-relaxed">
              We schedule all appointments by phone. Give us a call during business hours and one of our team members will find a time that works for you.
            </p>
          </div>

          <a
            href={`tel:${siteConfig.phone.replace(/[^0-9]/g, '')}`}
            data-testid="link-schedule-call"
          >
            <Button
              size="lg"
              className="h-16 px-10 text-xl bg-primary font-bold tracking-wide"
            >
              <Phone className="w-6 h-6 mr-3" />
              {siteConfig.phone}
            </Button>
          </a>

          <div className="pt-4 border-t border-white/5 grid grid-cols-1 sm:grid-cols-2 gap-6 text-left">
            <div className="flex items-start gap-4">
              <div className="p-3 bg-primary/10 rounded-xl shrink-0">
                <Clock className="w-5 h-5 text-primary" />
              </div>
              <div>
                <h3 className="font-bold text-white mb-1">Business Hours</h3>
                <div className="text-zinc-400 space-y-1 text-sm">
                  {siteConfig.hours.detailed.map((h, i) => (
                    <div key={i}>{h.day}: {h.hours}</div>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="p-3 bg-primary/10 rounded-xl shrink-0">
                <MapPin className="w-5 h-5 text-primary" />
              </div>
              <div>
                <h3 className="font-bold text-white mb-1">Our Location</h3>
                <a
                  href={siteConfig.address.mapLink}
                  target="_blank"
                  rel="noreferrer"
                  className="text-zinc-400 hover:text-primary transition-colors text-sm"
                >
                  {siteConfig.address.street}<br />
                  {siteConfig.address.city}, {siteConfig.address.state} {siteConfig.address.zip}
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
