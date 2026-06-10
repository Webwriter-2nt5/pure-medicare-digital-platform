import Image from "next/image";
import Link from "next/link";
import { IMAGES } from "@/constants/images";
import { MessageCircle, CheckCircle } from "lucide-react";

const services = [
  {
    title: "PRP Therapy",
    badge: "Hair Fall",
    image: IMAGES.treatments.prp,
    desc: "Platelet-Rich Plasma therapy to stimulate hair follicles and promote natural hair growth using your body's own growth factors.",
    benefits: ["Natural hair regrowth", "Minimally invasive"],
    premium: true,
  },
  {
    title: "PRP + GFC Combo",
    badge: "Advanced Hair",
    image: IMAGES.treatments.combo,
    desc: "A synergistic approach combining Platelet-Rich Plasma and Growth Factor Concentrate for accelerated and denser hair restoration.",
    benefits: ["Enhanced efficacy", "Faster visible results"],
    premium: true,
  },
  {
    title: "GFC Therapy",
    badge: "Hair Fall",
    image: IMAGES.treatments.gfc,
    desc: "Growth Factor Concentrate therapy utilizes highly concentrated growth factors extracted from your blood to rejuvenate hair roots.",
    benefits: ["Highly concentrated formula", "Fewer sessions required"],
    premium: true,
  },
  {
    title: "Microneedling",
    badge: "Dermatology",
    image: IMAGES.treatments.microneedling,
    desc: "Collagen induction therapy that uses fine needles to create micro-punctures, stimulating the skin's natural healing process.",
    benefits: ["Improves skin texture", "Reduces acne scars"],
    premium: false,
  },
  {
    title: "Exosome Therapy",
    badge: "Advanced Derm",
    image: IMAGES.treatments.exosome,
    desc: "The cutting-edge of regenerative medicine, delivering potent cellular signals to drastically improve skin and hair vitality.",
    benefits: ["Next-generation regeneration", "Potent anti-aging effects"],
    premium: true,
  },
  {
    title: "Skin Biotin",
    badge: "Dermatology",
    image: IMAGES.treatments.biotin,
    desc: "Targeted nutritional therapy delivered directly to the dermal layer to strengthen skin barrier and improve overall radiance.",
    benefits: ["Deep nourishment", "Improves skin elasticity"],
    premium: false,
  },
];

export default function ServicesPage() {
  return (
    <div className="flex-1 w-full pb-xl">
      <header className="text-center mb-lg pt-lg px-margin-mobile md:px-margin-desktop">
        <h1 className="font-display-lg text-display-lg text-primary mb-4">Our Specialized Treatments</h1>
        <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl mx-auto">
          Advanced clinical solutions for hair and skin restoration, delivered with precision and care.
        </p>
      </header>

      <div className="max-w-7xl mx-auto px-margin-mobile md:px-margin-desktop">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-md">
          {services.map((service, idx) => (
            <div
              key={idx}
              className={`glass-card rounded-xl overflow-hidden hover-scale flex flex-col ${service.premium ? 'premium-border' : ''}`}
            >
              <div className="h-48 bg-surface-container-low relative w-full">
                <Image src={service.image} alt={service.title} fill sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw" priority={idx < 3} className="object-cover" referrerPolicy="no-referrer" />
                <div className="absolute top-4 right-4 bg-secondary/90 text-on-secondary font-label-md text-label-md px-3 py-1 rounded-full backdrop-blur-sm">
                  {service.badge}
                </div>
              </div>
              <div className="p-md flex-grow flex flex-col">
                <h3 className="font-headline-md text-headline-md text-on-surface mb-2">{service.title}</h3>
                <p className="font-body-md text-body-md text-on-surface-variant mb-6 flex-grow">{service.desc}</p>
                <ul className="mb-6 space-y-2">
                  {service.benefits.map((benefit, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-on-surface-variant">
                      <CheckCircle className="text-primary w-4 h-4 mt-0.5" />
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>
                <Link
                  href={`/book?service=${encodeURIComponent(service.title)}`}
                  className={`w-full py-3 font-label-md text-label-md rounded-lg text-center transition-colors block ${service.premium ? 'accent-gradient text-on-primary hover:opacity-90' : 'border border-primary text-primary hover:bg-primary/5'}`}
                >
                  Book Consultation
                </Link>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-lg text-center bg-surface-container-low p-md rounded-lg border border-outline-variant max-w-2xl mx-auto">
          <p className="font-body-md text-body-md text-on-surface-variant mb-4">
            * Pricing varies by session count and individual treatment plans.
          </p>
          <a
            href="https://wa.me/8801234567890"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 text-secondary font-label-md text-label-md hover:underline"
          >
            <MessageCircle className="w-5 h-5" />
            Chat with us on WhatsApp for exact quotes
          </a>
        </div>
      </div>
    </div>
  );
}
