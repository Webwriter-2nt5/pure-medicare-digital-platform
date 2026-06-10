import Image from "next/image";
import { IMAGES } from "@/constants/images";
import { Award, Users, Star, Sparkles, MapPin, Clock, Navigation } from "lucide-react";
import { ImageWithFallback } from "@/components/ImageWithFallback";

export default function AboutPage() {
  return (
    <div className="flex-1 w-full pb-xl">
      <div className="max-w-7xl mx-auto px-margin-mobile md:px-margin-desktop py-lg">
        {/* Hero Section */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-xl mb-xl items-center">
          <div>
            <h1 className="font-display-lg text-display-lg text-primary mb-6">About Pure Medicare</h1>
            <p className="font-body-lg text-body-lg text-on-surface-variant mb-12 leading-relaxed">
              Dhaka&apos;s leading clinic for non-surgical hair and skin restoration. We combine cutting-edge technology with clinical expertise to deliver treatments that are both safe and highly effective.
            </p>
            <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-6 premium-border soft-shadow">
              <div className="flex items-start gap-6">
                <Award className="text-tertiary-container w-10 h-10 flex-shrink-0" />
                <div>
                  <h3 className="font-headline-md text-headline-md text-on-surface mb-2">Our Philosophy</h3>
                  <p className="font-body-md text-body-md text-on-surface-variant italic">&quot;Results that look and feel natural.&quot;</p>
                </div>
              </div>
            </div>
          </div>
          <div className="relative h-[400px] rounded-xl overflow-hidden soft-shadow">
            <Image src={IMAGES.aboutHero} alt="Clinical setting" fill sizes="(max-width: 768px) 100vw, 50vw" priority className="object-cover" referrerPolicy="no-referrer" />
            <div className="absolute inset-0 bg-primary/5"></div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="mb-xl">
          <h2 className="font-headline-lg text-headline-lg text-primary mb-lg text-center">Our Impact</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {[
              { icon: Users, stat: "500+", label: "Patients" },
              { icon: Star, stat: "4.9★", label: "Rating", color: "text-tertiary-container" },
              { icon: Sparkles, stat: "Natural", label: "Treatments", color: "text-secondary", premium: true },
              { icon: Navigation, stat: "Daily", label: "Walk-ins" }
            ].map((item, idx) => {
              const Icon = item.icon;
              return (
                <div key={idx} className={`bg-surface-container-lowest rounded-xl p-6 text-center soft-shadow hover-scale border border-outline-variant/30 ${item.premium ? 'premium-border' : ''}`}>
                  <Icon className={`w-10 h-10 mx-auto mb-4 ${item.color || 'text-primary'}`} />
                  <div className="font-headline-md text-headline-md text-primary mb-1">{item.stat}</div>
                  <div className="font-label-md text-label-md text-on-surface-variant">{item.label}</div>
                </div>
              )
            })}
          </div>
        </section>

        {/* Team Section */}
        <section className="mb-xl">
          <h2 className="font-headline-lg text-headline-lg text-primary mb-lg text-center">Expert Team</h2>
          <div className="flex flex-col md:flex-row gap-8 justify-center">
            {[
              { name: "Dr. Asif Mehedi", role: "Chief Dermatologist", img: "/dr-asif-mehedi.png?v=1", imgClass: "object-cover scale-[1.35] translate-y-1" },
              { name: "Dr. S. Islam", role: "Hair Restoration Specialist", img: IMAGES.doctor2, imgClass: "object-cover" }
            ].map((dr, idx) => (
              <div key={idx} className="bg-surface-container-lowest p-6 rounded-xl text-center w-full md:w-64 soft-shadow hover-scale border border-outline-variant/30">
                <div className="w-32 h-32 mx-auto rounded-full overflow-hidden mb-4 border-4 border-surface-container relative bg-surface-variant">
                  <ImageWithFallback src={dr.img} alt={dr.name} fill sizes="128px" className={dr.imgClass} referrerPolicy="no-referrer" fallbackType="user" />
                </div>
                <h3 className="font-headline-md text-headline-md text-on-surface">{dr.name}</h3>
                <p className="font-label-md text-label-md text-secondary mt-2 bg-secondary/10 inline-block px-3 py-1 rounded-full">{dr.role}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Location & Hours */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-8 bg-surface-container-low p-6 md:p-12 rounded-xl">
          <div>
            <h3 className="font-headline-md text-headline-md text-primary mb-6 flex items-center gap-2">
              <MapPin className="text-secondary w-6 h-6" /> Visit Us
            </h3>
            <div className="font-body-md text-body-md text-on-surface-variant space-y-2 mb-6">
              <p>Pure Medicare</p>
              <p>60 feet, Mirpur</p>
              <p>Dhaka, Bangladesh</p>
            </div>
            <div className="w-full h-48 bg-surface-variant rounded-lg overflow-hidden border border-outline-variant flex items-center justify-center relative">
              <iframe
                src="https://maps.google.com/maps?q=23.785422,90.367811&z=15&output=embed"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
          </div>
          <div>
            <h3 className="font-headline-md text-headline-md text-primary mb-6 flex items-center gap-2">
              <Clock className="text-secondary w-6 h-6" /> Hours
            </h3>
            <ul className="space-y-4 font-body-md text-body-md text-on-surface-variant">
              <li className="flex justify-between border-b border-outline-variant/30 pb-3"><span>Monday - Thursday</span><span className="font-label-md text-label-md text-on-surface">10:00 AM - 8:00 PM</span></li>
              <li className="flex justify-between border-b border-outline-variant/30 pb-3"><span>Friday</span><span className="font-label-md text-label-md text-on-surface">3:00 PM - 9:00 PM</span></li>
              <li className="flex justify-between border-b border-outline-variant/30 pb-3"><span>Saturday</span><span className="font-label-md text-label-md text-on-surface">10:00 AM - 8:00 PM</span></li>
              <li className="flex justify-between pb-3"><span>Sunday</span><span className="font-label-md text-label-md text-error">Closed</span></li>
            </ul>
          </div>
        </section>
      </div>
    </div>
  );
}
