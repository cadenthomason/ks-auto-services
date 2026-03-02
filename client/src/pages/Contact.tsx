import { useState } from "react";
import { siteConfig } from "@/config/site.config";
import { useCreateContactMessage } from "@/hooks/use-contact";
import { PageHeader } from "@/components/ui/PageHeader";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { MapPin, Phone, Mail, Clock, Send } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { api } from "@shared/routes";
import { z } from "zod";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";

type FormValues = z.infer<typeof api.contact.create.input>;

export default function Contact() {
  const mutation = useCreateContactMessage();
  
  const form = useForm<FormValues>({
    resolver: zodResolver(api.contact.create.input),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      message: "",
      sourcePage: "contact",
    },
  });

  const onSubmit = (data: FormValues) => {
    mutation.mutate(data, {
      onSuccess: () => {
        form.reset();
      }
    });
  };

  return (
    <div className="min-h-screen">
      <PageHeader 
        title="Contact Us" 
        description="Have a question or need to schedule an appointment? We're here to help."
      />

      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          
          {/* Contact Info */}
          <div>
            <h2 className="text-3xl font-display font-bold text-white mb-8">Get in Touch</h2>
            <p className="text-zinc-400 mb-12 text-lg">
              Whether you need a routine check-up or major repairs, our team is ready to provide top-tier service. Reach out via phone or fill out the form, and we'll get back to you promptly.
            </p>

            <div className="space-y-8">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-primary/10 rounded-xl shrink-0">
                  <Phone className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-bold text-white mb-1">Phone</h3>
                  <a href={`tel:${siteConfig.phone.replace(/[^0-9]/g, '')}`} className="text-zinc-400 hover:text-primary transition-colors text-lg">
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
                  <a href={siteConfig.address.mapLink} target="_blank" rel="noreferrer" className="text-zinc-400 hover:text-primary transition-colors">
                    {siteConfig.address.street}<br/>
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
                      <div key={i} className="flex justify-between w-48">
                        <span>{h.day}</span>
                        <span>{h.hours}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-secondary/30 border border-white/5 rounded-2xl p-8 lg:p-10">
            <h3 className="text-2xl font-display font-bold text-white mb-6">Send a Message</h3>
            
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-zinc-300">Full Name</FormLabel>
                      <FormControl>
                        <Input placeholder="John Doe" className="bg-background border-white/10 text-white h-12" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-zinc-300">Email Address</FormLabel>
                        <FormControl>
                          <Input type="email" placeholder="john@example.com" className="bg-background border-white/10 text-white h-12" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="phone"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-zinc-300">Phone Number (Optional)</FormLabel>
                        <FormControl>
                          <Input type="tel" placeholder="(555) 123-4567" className="bg-background border-white/10 text-white h-12" {...field} value={field.value || ""} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <FormField
                  control={form.control}
                  name="message"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-zinc-300">How can we help?</FormLabel>
                      <FormControl>
                        <Textarea 
                          placeholder="Describe the issue with your vehicle or what service you need..." 
                          className="bg-background border-white/10 text-white min-h-[150px] resize-y" 
                          {...field} 
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <Button 
                  type="submit" 
                  size="lg" 
                  className="w-full h-14 text-lg bg-primary hover:bg-primary/90 text-white"
                  disabled={mutation.isPending}
                >
                  {mutation.isPending ? "Sending..." : (
                    <>Send Message <Send className="w-5 h-5 ml-2" /></>
                  )}
                </Button>
              </form>
            </Form>
          </div>

        </div>
      </section>
    </div>
  );
}
