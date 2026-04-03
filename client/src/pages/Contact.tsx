import { siteConfig } from "@/config/site.config";
import { PageHeader } from "@/components/ui/PageHeader";
import { Button } from "@/components/ui/button";
import { MapPin, Phone, Mail, Clock } from "lucide-react";

export default function Contact() {
  return (
    <div className="min-h-screen">
      <PageHeader
        title="Contact Us"
        description="Have a question or need service? Call us and we'll take care of you."
      />

      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">

          {/* Contact Info */}
          <div>
            <h2 className="text-3xl font-display font-bold text-white mb-8">Get in Touch</h2>
            <p className="text-zinc-400 mb-12 text-lg leading-relaxed">
              The best way to reach us is by phone. Our team is available during business hours to answer questions, provide estimates, and schedule appointments.
            </p>

            <div className="space-y-8">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-primary/10 rounded-xl shrink-0">
                  <Phone className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-bold text-white mb-1">Phone</h3>
                  <a
                    href={`tel:${siteConfig.phone.replace(/[^0-9]/g, '')}`}
                    className="text-zinc-400 hover:text-primary transition-colors text-lg"
                    data-testid="link-contact-phone"
                  >
                    {siteConfig.phone}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="p-3 bg-primary/10 rounded-xl shrink-0">
                  <MapPin className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-bold text-white mb-1">Location</h3>
                  <a
                    href={siteConfig.address.mapLink}
                    target="_blank"
                    rel="noreferrer"
                    className="text-zinc-400 hover:text-primary transition-colors"
                    data-testid="link-contact-address"
                  >
                    {siteConfig.address.street}<br />
                    {siteConfig.address.city}, {siteConfig.address.state} {siteConfig.address.zip}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="p-3 bg-primary/10 rounded-xl shrink-0">
                  <Clock className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-bold text-white mb-1">Business Hours</h3>
                  <div className="text-zinc-400 space-y-1">
                    {siteConfig.hours.detailed.map((h, i) => (
                      <div key={i} className="flex justify-between w-52">
                        <span>{h.day}</span>
                        <span>{h.hours}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Call CTA Panel */}
          <div className="bg-secondary/30 border border-white/5 rounded-2xl p-8 lg:p-10 text-center space-y-6">
            <div className="flex items-center justify-center w-16 h-16 mx-auto bg-primary/10 rounded-full">
              <Phone className="w-8 h-8 text-primary" />
            </div>
            <div>
              <h3 className="text-2xl font-display font-bold text-white mb-3">
                Ready to Schedule?
              </h3>
              <p className="text-zinc-400 leading-relaxed">
                We schedule all appointments over the phone. Give us a call during business hours and we'll get you in as soon as possible.
              </p>
            </div>
            <a
              href={`tel:${siteConfig.phone.replace(/[^0-9]/g, '')}`}
              data-testid="button-contact-call"
            >
              <Button size="lg" className="w-full h-14 text-lg bg-primary font-semibold">
                <Phone className="w-5 h-5 mr-2" />
                Call {siteConfig.phone}
              </Button>
            </a>
            <p className="text-zinc-500 text-sm">
              {siteConfig.hours.display}
            </p>
          </div>

        </div>
      </section>
    </div>
  );
}
