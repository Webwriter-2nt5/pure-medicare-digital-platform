"use client";

import { useState } from "react";
import { useUiStore } from "@/store/uiStore";

export default function ContactForm() {
  const { addToast } = useUiStore();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate EmailJS or Web3Forms post
    setTimeout(() => {
      setIsSubmitting(false);
      addToast("Your inquiry has been sent successfully!", "success");
      (e.target as HTMLFormElement).reset();
    }, 1000);
  };

  return (
    <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <div className="space-y-2">
        <label htmlFor="name" className="font-label-md text-label-md text-on-surface-variant">Full Name</label>
        <input required type="text" id="name" placeholder="John Doe" className="w-full rounded-lg border border-outline-variant bg-surface px-4 py-3 text-body-md focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all" />
      </div>
      <div className="space-y-2">
        <label htmlFor="phone" className="font-label-md text-label-md text-on-surface-variant">Phone Number</label>
        <input required pattern="(^01[3-9]\d{8}$)|(^\+8801[3-9]\d{8}$)" title="Please enter a valid Bangladeshi phone number" type="tel" id="phone" placeholder="+880 1XXX XXXXXX" className="w-full rounded-lg border border-outline-variant bg-surface px-4 py-3 text-body-md focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all" />
      </div>
      <div className="space-y-2 md:col-span-2">
        <label htmlFor="treatment" className="font-label-md text-label-md text-on-surface-variant">Treatment Interest</label>
        <select required id="treatment" defaultValue="" className="w-full rounded-lg border border-outline-variant bg-surface px-4 py-3 text-body-md focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all">
          <option value="" disabled>Select a treatment</option>
          <option value="prp">PRP Therapy</option>
          <option value="gfc">GFC Treatment</option>
          <option value="laser">Laser Hair Removal</option>
          <option value="derma">Dermatology Consultation</option>
          <option value="other">Other</option>
        </select>
      </div>
      <div className="space-y-2 md:col-span-2">
        <label htmlFor="date" className="font-label-md text-label-md text-on-surface-variant">Preferred Date</label>
        <input required type="date" min={new Date().toISOString().split("T")[0]} id="date" className="w-full rounded-lg border border-outline-variant bg-surface px-4 py-3 text-body-md focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all" />
      </div>
      <div className="space-y-2 md:col-span-2">
        <label htmlFor="message" className="font-label-md text-label-md text-on-surface-variant">Message (Optional)</label>
        <textarea id="message" minLength={10} placeholder="Any specific concerns or questions?" rows={4} className="w-full rounded-lg border border-outline-variant bg-surface px-4 py-3 text-body-md focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"></textarea>
      </div>
      <div className="md:col-span-2 pt-2">
        <button disabled={isSubmitting} type="submit" className="w-full accent-gradient text-white py-4 rounded-lg font-label-md text-label-md uppercase tracking-wide hover:opacity-90 transition-opacity disabled:opacity-50">
          {isSubmitting ? "Sending..." : "Submit Request"}
        </button>
      </div>
    </form>
  );
}
