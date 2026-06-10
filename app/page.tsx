import Image from "next/image";
import Link from "next/link";
import { IMAGES } from "@/constants/images";
import { CheckCircle, Heart, Shield, Sparkles, ArrowRight, Activity, Beaker, Tag } from "lucide-react";

export default function HomePage() {
  return (
    <div className="flex-1 w-full pb-xl overflow-hidden">
      {/* Hero Section */}
      <section className="relative w-full overflow-hidden bg-surface-container-lowest">
        {/* Decorative Background Elements */}
        <div className="absolute inset-0 bg-gradient-to-br from-surface-container-lowest via-primary/5 to-secondary/10 pointer-events-none"></div>
        <div className="absolute -top-32 -left-32 w-[500px] h-[500px] bg-primary/10 rounded-full blur-[100px] pointer-events-none"></div>
        <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-secondary/10 rounded-full blur-[120px] translate-y-1/4 pointer-events-none"></div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-margin-mobile md:px-margin-desktop py-xl md:py-[120px] grid grid-cols-1 md:grid-cols-2 gap-lg items-center">
          <div className="z-10 flex flex-col items-start space-y-md">
            <span className="inline-flex items-center gap-2 px-4 py-2 bg-secondary/10 text-secondary rounded-full font-label-md text-label-md animate-fade-in-up">
              <CheckCircle className="w-4 h-4" />
              Patients from all sides of Dhaka visit daily
            </span>
            <h1 className="font-display-lg text-display-lg text-on-surface leading-tight">
              Modern solution for hair fall & skin problems now at your hands!
            </h1>
            <p className="font-body-lg text-body-lg text-on-surface-variant">
              Clinical Excellence in Dhaka
            </p>
            <div className="flex flex-col sm:flex-row gap-4 pt-4 w-full sm:w-auto">
              <Link
                href="/services"
                className="accent-gradient text-on-primary font-label-md text-label-md px-8 py-4 rounded-lg text-center hover-scale shadow-md"
              >
                View Treatments
              </Link>
              <Link
                href="/book"
                className="border-2 border-primary text-primary bg-transparent font-label-md text-label-md px-8 py-4 rounded-lg text-center hover:bg-primary/5 transition-colors"
              >
                Book Consultation
              </Link>
            </div>
          </div>
          <div className="relative w-full h-[400px] md:h-[600px] rounded-xl overflow-hidden soft-shadow group">
            <Image
              src={IMAGES.clinic}
              alt="Clinic Interior"
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-700"
              priority
              sizes="(max-width: 768px) 100vw, 50vw"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="max-w-7xl mx-auto px-margin-mobile md:px-margin-desktop py-xl">
        <div className="text-center mb-lg">
          <h2 className="font-headline-lg text-headline-lg text-on-surface mb-4">Our Premium Services</h2>
          <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl mx-auto">
            Advanced treatments tailored for optimal results.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-md">
          {[
            { title: "PRP Therapy", desc: "Platelet-Rich Plasma treatment for hair restoration.", icon: Activity, href: "/services" },
            { title: "GFC Treatment", desc: "Growth Factor Concentrate therapy for advanced hair fall.", icon: Shield, href: "/prp-gfc" },
            { title: "Microneedling", desc: "Collagen induction therapy for scar reduction.", icon: Sparkles, href: "/services" },
            { title: "Skin Biotin", desc: "Essential vitamin treatments to nourish your skin.", icon: Beaker, href: "/services" },
          ].map((service, idx) => {
            const Icon = service.icon;
            return (
              <Link key={idx} href={service.href} className="bg-surface-container-lowest rounded-lg p-md soft-shadow hover-scale premium-border flex flex-col group border border-outline-variant/30">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mb-6 group-hover:bg-primary transition-colors">
                  <Icon className="text-primary group-hover:text-on-primary transition-colors w-6 h-6" />
                </div>
                <h3 className="font-headline-md text-headline-md text-on-surface mb-2">{service.title}</h3>
                <p className="font-body-md text-body-md text-on-surface-variant mb-6 flex-grow">{service.desc}</p>
                <div className="font-label-md text-label-md text-primary flex items-center gap-2 mt-auto">
                  Learn More <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </Link>
            )
          })}
        </div>
      </section>

      {/* Gold Banner */}
      <section className="max-w-7xl mx-auto px-margin-mobile md:px-margin-desktop py-lg">
        <div className="bg-tertiary-container rounded-xl p-lg flex flex-col md:flex-row items-center justify-between text-on-tertiary-container shadow-sm relative overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-white/20 via-transparent to-transparent pointer-events-none"></div>
          <div className="z-10 flex items-center gap-md mb-6 md:mb-0">
            <Tag className="w-10 h-10 text-tertiary" />
            <div>
              <h3 className="font-headline-md text-headline-md font-bold mb-1">Limited time discounted prices</h3>
              <p className="font-body-md text-body-md opacity-90">Experience premium care at special rates.</p>
            </div>
          </div>
          <Link href="/book" className="z-10 bg-on-tertiary-container text-tertiary-container font-label-md text-label-md px-8 py-4 rounded-lg hover:scale-105 transition-transform font-semibold text-center w-full md:w-auto">
            Book Consultation
          </Link>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="bg-surface-container-low py-xl mt-xl">
        <div className="max-w-7xl mx-auto px-margin-mobile md:px-margin-desktop">
          <div className="text-center mb-lg">
            <h2 className="font-headline-lg text-headline-lg text-on-surface mb-4">Why Choose Us</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-md">
            {[
              { title: "Natural Results", icon: Sparkles, desc: "We prioritize subtle, effective enhancements that look and feel natural." },
              { title: "Expert Care", icon: Shield, desc: "Administered by certified dermatologists utilizing state-of-the-art technology." },
              { title: "Patient-First", icon: Heart, desc: "Your comfort, safety, and understanding are our top priorities." },
            ].map((feature, idx) => {
              const Icon = feature.icon;
              return (
                <div key={idx} className="bg-surface-container-lowest p-md rounded-xl soft-shadow flex flex-col items-center text-center">
                  <div className="w-16 h-16 bg-secondary/10 rounded-full flex items-center justify-center mb-6">
                    <Icon className="text-secondary w-8 h-8" />
                  </div>
                  <h4 className="font-headline-md text-headline-md text-on-surface mb-4">{feature.title}</h4>
                  <p className="font-body-md text-body-md text-on-surface-variant">{feature.desc}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Instagram Feed */}
      <section className="max-w-7xl mx-auto px-margin-mobile md:px-margin-desktop py-xl">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end mb-lg gap-4">
          <div>
            <h2 className="font-headline-lg text-headline-lg text-on-surface mb-2">Follow Our Journey</h2>
            <p className="font-body-md text-body-md text-on-surface-variant">Real results, daily updates.</p>
          </div>
          <a href="#" className="font-label-md text-label-md text-primary flex items-center hover:underline">
            @puremedicare_dhaka
          </a>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-6 gap-4">
          {IMAGES.instagram.map((src, idx) => (
            <div key={idx} className={`aspect-square rounded-lg overflow-hidden relative group cursor-pointer ${idx > 2 ? 'hidden lg:block' : ''}`}>
              <Image src={src} fill sizes="(max-width: 1024px) 50vw, 16vw" alt={`Instagram post ${idx + 1}`} className="object-cover group-hover:scale-110 transition-transform duration-500" referrerPolicy="no-referrer" />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <Heart className="text-white w-8 h-8" />
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
