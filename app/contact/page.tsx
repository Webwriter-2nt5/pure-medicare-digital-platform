import Image from "next/image";
import { Phone, MessageCircle, Mail, MapPin, Camera, ThumbsUp } from "lucide-react";
import ContactForm from "./ContactForm";

export default function ContactPage() {
  return (
    <div className="flex-1 w-full pb-xl">
      <div className="max-w-7xl mx-auto px-margin-mobile md:px-margin-desktop py-lg">
        <div className="text-center mb-lg">
          <h1 className="font-display-lg text-display-lg text-primary mb-4">Get in Touch</h1>
          <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl mx-auto">
            Ready to transform your skin and hair? Our experts are here to answer your questions and guide you through your personalized treatment journey.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left Column */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <div className="glass-card rounded-xl p-6 flex flex-col gap-6">
              {/* Phone */}
              <a href="tel:+8801234567890" className="flex items-start gap-4 hover-scale group">
                <div className="w-12 h-12 rounded-full bg-primary-container flex items-center justify-center text-primary shrink-0 group-hover:bg-primary group-hover:text-white transition-colors">
                  <Phone className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-headline-sm text-headline-sm text-on-surface mb-1">Call Us</h3>
                  <p className="font-body-md text-body-md text-on-surface-variant mb-2">Speak directly with our care team.</p>
                  <span className="text-primary font-label-md text-label-md group-hover:underline">+880 1234 567 890</span>
                </div>
              </a>
              
              {/* WhatsApp */}
              <a href="https://wa.me/8801234567890" target="_blank" rel="noopener noreferrer" className="flex items-start gap-4 hover-scale group">
                <div className="w-12 h-12 rounded-full bg-[#25D366]/10 flex items-center justify-center text-[#25D366] shrink-0 group-hover:bg-[#25D366] group-hover:text-white transition-colors">
                  <MessageCircle className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-headline-sm text-headline-sm text-on-surface mb-1">WhatsApp</h3>
                  <p className="font-body-md text-body-md text-on-surface-variant mb-2">Quick answers and easy booking.</p>
                  <span className="text-[#25D366] font-label-md text-label-md group-hover:underline">Message Us</span>
                </div>
              </a>
              
              {/* Email */}
              <a href="mailto:info@puremedicare.com" className="flex items-start gap-4 hover-scale group">
                <div className="w-12 h-12 rounded-full bg-surface-container-high flex items-center justify-center text-on-surface-variant shrink-0 group-hover:bg-primary group-hover:text-white transition-colors">
                  <Mail className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-headline-sm text-headline-sm text-on-surface mb-1">Email</h3>
                  <p className="font-body-md text-body-md text-on-surface-variant mb-2">Send us detailed inquiries.</p>
                  <span className="text-primary font-label-md text-label-md group-hover:underline">info@puremedicare.com</span>
                </div>
              </a>
            </div>

            <div className="glass-card rounded-xl p-6">
              <h4 className="font-label-md text-label-md text-on-surface-variant mb-4 uppercase tracking-wider">Connect With Us</h4>
              <div className="flex gap-4">
                <a href="#" className="w-10 h-10 rounded-full bg-surface-container-high flex items-center justify-center text-on-surface-variant hover:bg-primary-container hover:text-primary transition-colors">
                  <Camera className="w-5 h-5" />
                </a>
                <a href="#" className="w-10 h-10 rounded-full bg-surface-container-high flex items-center justify-center text-on-surface-variant hover:bg-primary-container hover:text-primary transition-colors">
                  <ThumbsUp className="w-5 h-5" />
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Form & Map */}
          <div className="lg:col-span-7 flex flex-col gap-8">
            <div className="bg-surface-container-lowest rounded-xl p-6 md:p-8 border border-outline-variant/30 shadow-[0_4px_20px_rgba(0,0,0,0.05)] relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary to-secondary"></div>
              <h2 className="font-headline-md text-headline-md text-on-surface mb-6">Book a Consultation</h2>
              
              <ContactForm />
            </div>

            <div className="rounded-xl overflow-hidden shadow-[0_4px_20px_rgba(0,0,0,0.05)] border border-outline-variant/30 bg-surface-container-lowest relative h-64 md:h-80 group">
              <iframe
                src="https://maps.google.com/maps?q=23.785422,90.367811&z=15&output=embed"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full border-0 absolute inset-0 z-0 opacity-80 group-hover:opacity-100 transition-opacity duration-300"
              ></iframe>
              <div className="absolute bottom-0 left-0 w-full bg-gradient-to-t from-surface-container-lowest via-surface-container-lowest/80 to-transparent p-6 pt-12 pointer-events-none z-10">
                <div className="flex items-center gap-2">
                  <MapPin className="text-primary w-6 h-6" />
                  <p className="font-label-md text-label-md text-on-surface">Located in Mirpur</p>
                </div>
                <p className="font-caption text-caption text-on-surface-variant mt-1 ml-8">Pure Medicare, 60 feet, Mirpur, Dhaka</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
