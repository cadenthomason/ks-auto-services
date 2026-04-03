import { Wrench, Car, ShieldCheck, ThermometerSnowflake, Battery, Zap, Droplets, Gauge } from "lucide-react";

export const siteConfig = {
  name: "K & S Auto Services",
  shortName: "K&S Auto",
  phone: "(405) 573-0221",
  email: "service@kandsauto.com",
  address: {
    street: "2010 Research Park Blvd",
    city: "Norman",
    state: "OK",
    zip: "73069",
    full: "2010 Research Park Blvd, Norman, OK 73069",
    mapLink: "https://maps.google.com/?q=2010+Research+Park+Blvd,+Norman,+OK+73069",
  },
  hours: {
    display: "8:00 AM - 5:30 PM M-F",
    detailed: [
      { day: "Monday - Friday", hours: "8:00 AM - 5:30 PM" },
      { day: "Saturday - Sunday", hours: "Closed" },
    ]
  },
  socials: {
    facebook: "#",
    instagram: "#",
    twitter: "#"
  },
  services: [
    {
      title: "Engine Diagnostics",
      slug: "engine-diagnostics",
      description: "Advanced computer diagnostics to accurately pinpoint engine issues before they become major problems.",
      longDescription: "Our state-of-the-art diagnostic equipment interfaces directly with your vehicle's onboard computer systems. We can quickly identify the root cause of check engine lights, performance issues, and reduced fuel economy. Don't guess what's wrong with your vehicle—let our certified technicians find out for sure.",
      icon: Gauge,
    },
    {
      title: "Brake Repair",
      slug: "brake-repair",
      description: "Comprehensive brake inspections, pad replacement, and rotor resurfacing.",
      longDescription: "Your brakes are your vehicle's most critical safety feature. We offer complete brake system services including pad and shoe replacement, rotor machining or replacement, caliper repair, and hydraulic system bleeding. If your brakes are squeaking, grinding, or feeling soft, bring your car to K&S immediately.",
      icon: ShieldCheck,
    },
    {
      title: "A/C & Heating",
      slug: "ac-heating",
      description: "Keep comfortable year-round with our climate control system repair and recharge services.",
      longDescription: "Oklahoma weather demands a fully functioning climate control system. We perform comprehensive leak tests, compressor replacements, evaporator core repairs, and freon recharges to ensure your cabin stays cool in the summer and warm in the winter.",
      icon: ThermometerSnowflake,
    },
    {
      title: "Transmission Service",
      slug: "transmission",
      description: "Fluid exchanges, clutch repairs, transmission diagnostics, rebuilds, and full replacement services.",
      longDescription: "Transmission issues can be daunting, but early intervention saves money. We provide routine fluid and filter changes to extend transmission life, as well as complex diagnostics, seal replacements, and clutch repairs. Our shop specializes in Manual & Automatic Transmission Rebuilds — restoring your existing transmission to factory performance — as well as full Transmission Replacement Services when a rebuild isn't the right solution. Whether it's a simple service interval or a complete overhaul, we have you covered.",
      icon: Car,
    },
    {
      title: "Electrical Systems",
      slug: "electrical",
      description: "Battery testing, alternator replacement, and complex wiring issue resolution.",
      longDescription: "Modern vehicles rely heavily on complex electrical systems. Our technicians are trained to track down parasitic draws, replace failing alternators and starters, test batteries, and repair intricate wiring harness issues that cause intermittent failures.",
      icon: Zap,
    },
    {
      title: "Routine Maintenance",
      slug: "maintenance",
      description: "Oil changes, fluid top-offs, belt replacements, and factory-scheduled tune-ups.",
      longDescription: "The best way to avoid costly repairs is regular maintenance. We offer comprehensive oil changes using premium synthetics, fluid checks, filter replacements, and interval maintenance (30k, 60k, 90k miles) to keep your vehicle running like new and preserve your warranty.",
      icon: Droplets,
    }
  ],
  locations: [
    {
      name: "Norman Headquarters",
      slug: "norman",
      address: "2010 Research Park Blvd, Norman, OK 73069",
      phone: "(405) 573-0221",
      features: ["Waiting Room", "Free Wi-Fi", "Drop-off Box", "Coffee"],
      isPrimary: true,
    }
  ],
  testimonials: [
    {
      name: "Sarah Jenkins",
      role: "Local Resident",
      text: "K & S Auto is the only place I trust with my SUV. They diagnosed a tricky electrical issue that the dealership couldn't find, and charged half the price. Honest, fast, and incredibly professional.",
      rating: 5,
    },
    {
      name: "Marcus T.",
      role: "Fleet Manager",
      text: "We run a small fleet of delivery vehicles in Norman and K&S keeps them all on the road. Their turnaround time is exceptional, which minimizes our downtime. Highly recommend.",
      rating: 5,
    },
    {
      name: "David Chen",
      role: "Commuter",
      text: "Dropped in for an oil change and brake check. No upselling, no high-pressure tactics. Just honest advice about what needed fixing now and what could wait. Found my new forever mechanic.",
      rating: 5,
    }
  ],
  faqs: [
    {
      question: "Do I need an appointment, or do you take walk-ins?",
      answer: "We gladly accept walk-ins for routine maintenance like oil changes and simple checks. However, for faster service or more complex diagnostics, we highly recommend calling ahead to schedule an appointment."
    },
    {
      question: "Do you offer warranties on your repairs?",
      answer: "Yes, we stand behind our work. Most of our repairs come with a standard parts and labor warranty. Please ask your service advisor for specific details regarding your particular repair."
    },
    {
      question: "Can I drop off my car after hours?",
      answer: "Absolutely. We have a secure key drop box located near the front entrance. Just fill out the envelope provided, enclose your keys, and drop it in the slot. We'll contact you first thing the next morning."
    },
    {
      question: "Do you provide estimates before doing the work?",
      answer: "Always. We will comprehensively diagnose the issue and provide you with a detailed estimate for parts and labor. We never proceed with unauthorized repairs."
    }
  ]
};
