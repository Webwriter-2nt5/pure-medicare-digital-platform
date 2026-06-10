import { FAQAccordion } from "@/components/FAQAccordion";
import { IMAGES } from "@/constants/images";
import { CheckCircle, Activity, Stethoscope, Droplets, ArrowRight } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { Suspense } from "react";

const faqs = [
  {
    question: "Is the procedure painful?",
    answer: "Discomfort is minimal. We use local anesthetics to ensure a comfortable experience during the extraction and application process."
  },
  {
    question: "What is the recovery time?",
    answer: "There is virtually no downtime. Most patients resume normal activities immediately, though some mild redness may occur for a few hours."
  },
  {
    question: "When will I see results?",
    answer: "Initial improvements can be seen within a few weeks, with optimal results developing over 3 to 6 months as natural regeneration occurs."
  },
  {
    question: "How many sessions are required?",
    answer: "Typically, 3-4 sessions spaced roughly a month apart are recommended for best results, followed by maintenance sessions once or twice a year."
  }
];

export default function PRPGFCPage() {
  return (
    <div className="flex-1 w-full pb-xl space-y-xl">
      {/* Hero & Infographic */}
      <section className="text-center pt-md px-margin-mobile md:px-margin-desktop">
        <h1 className="font-display-lg text-display-lg text-primary mb-6">Advanced Cell Therapy</h1>
        <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl mx-auto mb-lg">
          Understanding the science behind PRP and GFC treatments for effective hair and skin restoration.
        </p>
        <div className="bg-surface-container-low rounded-xl p-md md:p-lg soft-shadow overflow-hidden relative min-h-[300px] flex items-center justify-center max-w-7xl mx-auto">
          <Image src={IMAGES.treatments.combo} alt="Background" fill sizes="100vw" priority className="object-cover opacity-20 mix-blend-multiply" referrerPolicy="no-referrer" />
          <div className="relative z-10 grid grid-cols-1 md:grid-cols-3 gap-md w-full">
            <div className="bg-surface/90 backdrop-blur p-md rounded-lg flex flex-col items-center text-center">
              <Droplets className="w-10 h-10 text-primary mb-4" />
              <h3 className="font-label-md text-label-md font-bold text-primary mb-2">Step 1: Draw</h3>
              <p className="font-caption text-caption text-on-surface-variant">A small blood sample is drawn.</p>
            </div>
            <div className="bg-surface/90 backdrop-blur p-md rounded-lg flex flex-col items-center text-center">
              <Activity className="w-10 h-10 text-primary mb-4" />
              <h3 className="font-label-md text-label-md font-bold text-primary mb-2">Step 2: Centrifuge</h3>
              <p className="font-caption text-caption text-on-surface-variant">Plasma is separated and concentrated.</p>
            </div>
            <div className="bg-surface/90 backdrop-blur p-md rounded-lg flex flex-col items-center text-center">
              <Stethoscope className="w-10 h-10 text-primary mb-4" />
              <h3 className="font-label-md text-label-md font-bold text-primary mb-2">Step 3: Application</h3>
              <p className="font-caption text-caption text-on-surface-variant">Rich plasma is applied to target areas.</p>
            </div>
          </div>
        </div>
      </section>

      {/* PRP Definition Box */}
      <section className="max-w-7xl mx-auto px-margin-mobile md:px-margin-desktop">
        <div className="bg-surface-container-high rounded-xl p-lg border-l-4 border-primary">
          <h2 className="font-headline-md text-headline-md text-primary mb-4">Platelet-Rich Plasma: A natural way to restore growth</h2>
          <p className="font-body-md text-body-md text-on-surface-variant">
            PRP is a revolutionary treatment that utilizes the healing power of your own body. By isolating and concentrating the platelets found in your blood, we deliver powerful growth factors directly to areas needing repair, stimulating natural cellular regeneration for hair and skin.
          </p>
        </div>
      </section>

      {/* Comparison Table */}
      <section className="max-w-7xl mx-auto px-margin-mobile md:px-margin-desktop">
        <h2 className="font-headline-lg text-headline-lg text-primary mb-lg text-center">PRP vs GFC</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-md">
          <div className="bg-surface rounded-xl p-lg soft-shadow hover-scale border border-outline-variant">
            <h3 className="font-headline-md text-headline-md text-primary mb-6 flex items-center gap-2">
              <Droplets className="w-6 h-6" /> PRP
            </h3>
            <ul className="space-y-4 font-body-md text-body-md text-on-surface-variant">
              {['Uses entire plasma including platelets.', 'Standard preparation time.', 'Variable platelet concentration.', 'Great for general rejuvenation.'].map((item, i) => (
                <li key={i} className="flex items-start gap-3">
                  <CheckCircle className="text-primary w-5 h-5 flex-shrink-0" /> {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="bg-surface rounded-xl p-lg soft-shadow hover-scale premium-border">
            <h3 className="font-headline-md text-headline-md text-tertiary-container mb-6 flex items-center gap-2">
              <Activity className="w-6 h-6" /> GFC
            </h3>
            <ul className="space-y-4 font-body-md text-body-md text-on-surface-variant">
              {['Uses pure, highly concentrated growth factors.', 'Advanced proprietary preparation.', 'Consistent, high concentration.', 'Often yields faster visible results.'].map((item, i) => (
                <li key={i} className="flex items-start gap-3">
                  <CheckCircle className="text-tertiary-container w-5 h-5 flex-shrink-0" /> {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-3xl mx-auto px-margin-mobile md:px-margin-desktop">
        <h2 className="font-headline-lg text-headline-lg text-primary mb-lg text-center">Frequently Asked Questions</h2>
        <Suspense fallback={<div className="text-center">Loading FAQ...</div>}>
          <FAQAccordion faqs={faqs} />
        </Suspense>
      </section>

      <section className="text-center py-lg px-margin-mobile">
        <Link href="/book" className="inline-block accent-gradient text-on-primary font-headline-md text-headline-md px-12 py-4 rounded-xl hover-scale shadow-lg">
          Start Your Journey
        </Link>
      </section>
    </div>
  );
}
