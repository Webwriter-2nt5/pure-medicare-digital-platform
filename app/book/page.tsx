"use client";

import { useAppointmentStore } from "@/store/appointmentStore";
import { useUiStore } from "@/store/uiStore";
import { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { CheckCircle, Info, RefreshCw } from "lucide-react";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import clsx from "clsx";

const bookingSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters").max(50, "Name must be less than 50 characters").regex(/^[A-Za-z\s]+$/, "Name must not contain numbers"),
  phone: z.string().regex(/(^01[3-9]\d{8}$)|(^\+8801[3-9]\d{8}$)/, "Enter a valid Bangladeshi phone number"),
  treatment: z.string().min(1, "Please select a treatment"),
  date: z.string().min(1, "Please select a date"),
  time: z.string().min(1, "Please select a time"),
  notes: z.string().max(500, "Notes must be less than 500 characters").optional(),
});

type BookingFormValues = z.infer<typeof bookingSchema>;

function BookPageContent() {
  const searchParams = useSearchParams();
  const serviceParam = searchParams.get("service");
  
  const { draft, updateDraft, clearDraft } = useAppointmentStore();
  const { addToast } = useUiStore();
  
  const [isOffline, setIsOffline] = useState(false);
  const [hasRestored, setHasRestored] = useState(false);
  const [mounted, setMounted] = useState(false);

  const { register, handleSubmit, watch, setValue, reset, formState: { errors, isValid, isSubmitting } } = useForm<BookingFormValues>({
    resolver: zodResolver(bookingSchema),
    defaultValues: {
      name: "",
      phone: "",
      treatment: "",
      date: "",
      time: "",
      notes: ""
    },
    mode: "onChange",
  });

  const formValues = watch();
  
  useEffect(() => {
    setMounted(true);
    // Restore from draft
    if (draft.name || draft.phone || draft.treatment) {
      reset(draft);
    }
  }, []);

  useEffect(() => {
    if (serviceParam && !hasRestored) {
      setValue("treatment", serviceParam);
      setHasRestored(true);
    }
  }, [serviceParam, setValue, hasRestored]);

  useEffect(() => {
    const handleOnline = () => setIsOffline(false);
    const handleOffline = () => setIsOffline(true);
    
    setIsOffline(!navigator.onLine);
    window.addEventListener("online", handleOnline);
    window.addEventListener("offline", handleOffline);
    
    return () => {
      window.removeEventListener("online", handleOnline);
      window.removeEventListener("offline", handleOffline);
    };
  }, []);

  // Save draft
  useEffect(() => {
    if (mounted) {
      const timer = setTimeout(() => {
        updateDraft(formValues);
      }, 500);
      return () => clearTimeout(timer);
    }
  }, [formValues, updateDraft, mounted]);

  const onSubmit = async (data: BookingFormValues) => {
    if (isOffline) {
      addToast("You're offline. Please check your connection and try again.", "error");
      return;
    }

    // Simulate API call
    return new Promise((resolve) => {
      setTimeout(() => {
        addToast("Appointment request sent successfully!", "success");
        clearDraft();
        reset({
          name: "",
          phone: "",
          treatment: "",
          date: "",
          time: "",
          notes: ""
        });
        resolve(true);
        window.scrollTo({ top: 0, behavior: "smooth" });
      }, 1500);
    });
  };

  const handleWhatsAppBooking = () => {
    const d = watch();
    let msg = `Hi Pure Medicare, I want to book an appointment`;
    if (d.treatment) msg += ` for ${d.treatment}`;
    if (d.date) msg += ` on ${d.date}`;
    if (d.time) msg += ` at ${d.time}`;
    
    window.open(`https://wa.me/8801234567890?text=${encodeURIComponent(msg)}`, "_blank");
  };

  const handleClearDraft = () => {
    clearDraft();
    reset({
      name: "",
      phone: "",
      treatment: "",
      date: "",
      time: "",
      notes: ""
    });
    addToast("Draft cleared", "info");
  };

  const isFriday = (dateStr: string) => {
    if(!dateStr) return false;
    const date = new Date(dateStr);
    return date.getDay() === 5;
  };

  const hasDraftData = draft.name || draft.phone || draft.notes;

  if (!mounted) return null;

  return (
    <div className="flex-1 w-full pb-xl">
      <div className="max-w-4xl mx-auto px-margin-mobile md:px-margin-desktop mt-lg">
        <div className="text-center mb-lg">
          <h1 className="font-display-lg text-display-lg text-primary mb-4">Book Your Visit</h1>
          <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl mx-auto">
            Schedule your consultation with our clinical experts in Dhaka. Professional care, personalized for you.
          </p>
        </div>

        {hasDraftData && (
          <div className="mb-6 bg-secondary-container text-on-secondary-container p-4 rounded-lg flex items-center justify-between shadow-sm animate-fade-in-up">
            <span className="font-label-md">We found an unsaved draft. Continuing where you left off.</span>
            <button type="button" onClick={handleClearDraft} className="flex items-center gap-2 text-sm font-semibold hover:underline bg-white/20 px-3 py-1.5 rounded-md transition-colors">
              <RefreshCw className="w-4 h-4" /> Start Fresh
            </button>
          </div>
        )}

        <div className="bg-surface-container-lowest rounded-xl shadow-[0_4px_20px_rgba(0,0,0,0.05)] border-t-[4px] border-tertiary-container overflow-hidden">
          <div className="p-6 md:p-8">
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              {/* Personal Info */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="name" className="block font-label-md text-label-md text-on-surface mb-2">Full Name</label>
                  <input
                    type="text"
                    id="name"
                    {...register("name")}
                    placeholder="Enter your full name"
                    className={clsx(
                      "w-full bg-surface border rounded-lg px-4 py-3 font-body-md text-body-md text-on-surface outline-none transition-all",
                      errors.name ? "border-error focus:ring-2 focus:ring-error/20" : "border-outline-variant focus:border-primary focus:ring-2 focus:ring-primary/20"
                    )}
                  />
                  {errors.name && <p className="text-error text-caption mt-1">{errors.name.message}</p>}
                </div>
                <div>
                  <label htmlFor="phone" className="block font-label-md text-label-md text-on-surface mb-2">Phone Number</label>
                  <input
                    type="tel"
                    id="phone"
                    {...register("phone")}
                    placeholder="+880 1XX XXXXXXX"
                    className={clsx(
                      "w-full bg-surface border rounded-lg px-4 py-3 font-body-md text-body-md text-on-surface outline-none transition-all",
                      errors.phone ? "border-error focus:ring-2 focus:ring-error/20" : "border-outline-variant focus:border-primary focus:ring-2 focus:ring-primary/20"
                    )}
                  />
                  {errors.phone && <p className="text-error text-caption mt-1">{errors.phone.message}</p>}
                </div>
              </div>

              {/* Treatment Selection */}
              <div>
                <label htmlFor="treatment" className="block font-label-md text-label-md text-on-surface mb-2">Select Treatment Area</label>
                <select
                  id="treatment"
                  {...register("treatment")}
                  className={clsx(
                    "w-full bg-surface border rounded-lg px-4 py-3 font-body-md text-body-md text-on-surface outline-none transition-all",
                    errors.treatment ? "border-error" : "border-outline-variant focus:border-primary focus:ring-2 focus:ring-primary/20"
                  )}
                >
                  <option value="" disabled>Choose a primary concern...</option>
                  <option value="PRP Therapy">PRP Therapy</option>
                  <option value="PRP + GFC Combo">PRP + GFC Combo</option>
                  <option value="GFC Therapy">GFC Therapy</option>
                  <option value="Microneedling">Microneedling</option>
                  <option value="Exosome Therapy">Exosome Therapy</option>
                  <option value="Skin Biotin">Skin Biotin</option>
                  <option value="General Consultation">General Consultation</option>
                </select>
                {errors.treatment && <p className="text-error text-caption mt-1">{errors.treatment.message}</p>}
              </div>

              {/* Date & Time */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="date" className="block font-label-md text-label-md text-on-surface mb-2">Preferred Date</label>
                  <input
                    type="date"
                    id="date"
                    min={new Date().toISOString().split("T")[0]}
                    {...register("date", {
                      validate: (v) => !isFriday(v) || "Fridays are closed. Please select another date."
                    })}
                    className={clsx(
                      "w-full bg-surface border rounded-lg px-4 py-3 font-body-md text-body-md text-on-surface outline-none transition-all",
                      errors.date ? "border-error focus:ring-2 focus:ring-error/20" : "border-outline-variant focus:border-primary focus:ring-2 focus:ring-primary/20"
                    )}
                  />
                  {errors.date && <p className="text-error text-caption mt-1">{errors.date.message}</p>}
                </div>
                <div>
                  <label htmlFor="time" className="block font-label-md text-label-md text-on-surface mb-2">Preferred Time Slot</label>
                  <select
                    id="time"
                    {...register("time")}
                    className={clsx(
                      "w-full bg-surface border rounded-lg px-4 py-3 font-body-md text-body-md text-on-surface outline-none transition-all",
                      errors.time ? "border-error" : "border-outline-variant focus:border-primary focus:ring-2 focus:ring-primary/20"
                    )}
                  >
                    <option value="" disabled>Select an available time...</option>
                    <option value="10:00 AM">10:00 AM - 11:00 AM</option>
                    <option value="11:00 AM">11:00 AM - 12:00 PM</option>
                    <option value="02:00 PM">02:00 PM - 03:00 PM</option>
                    <option value="04:00 PM">04:00 PM - 05:00 PM</option>
                    <option value="06:00 PM">06:00 PM - 07:00 PM</option>
                  </select>
                  {errors.time && <p className="text-error text-caption mt-1">{errors.time.message}</p>}
                </div>
              </div>

              {/* Additional Notes */}
              <div>
                <label htmlFor="notes" className="block font-label-md text-label-md text-on-surface mb-2">Additional Notes (Optional)</label>
                <textarea
                  id="notes"
                  {...register("notes")}
                  placeholder="Briefly describe your symptoms or specific requests..."
                  rows={3}
                  className="w-full bg-surface border border-outline-variant rounded-lg px-4 py-3 font-body-md text-body-md text-on-surface outline-none transition-all resize-none focus:border-primary focus:ring-2 focus:ring-primary/20"
                ></textarea>
                {errors.notes && <p className="text-error text-caption mt-1">{errors.notes.message}</p>}
              </div>

              {/* Policy Note */}
              <div className="bg-surface-container-low p-4 rounded-lg flex items-start gap-4 border border-surface-variant">
                <Info className="text-outline w-5 h-5 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-caption text-caption text-on-surface-variant">Cancellation Policy</p>
                  <p className="font-body-md text-body-md text-on-surface mt-1">Please notify us 24 hours in advance if you need to cancel or reschedule your appointment.</p>
                </div>
              </div>

              {/* Actions */}
              <div className="pt-4 flex flex-col sm:flex-row gap-4 items-center">
                <button
                  type="submit"
                  disabled={!isValid || isSubmitting}
                  className="w-full sm:w-auto flex-1 accent-gradient text-on-primary font-label-md text-label-md py-4 px-6 rounded-lg shadow-sm hover:scale-[1.02] hover:shadow-md transition-all duration-200 flex items-center justify-center gap-2 disabled:opacity-50 disabled:pointer-events-none"
                >
                  <span>{isSubmitting ? "Confirming..." : "Confirm Appointment"}</span>
                  <CheckCircle className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  onClick={handleWhatsAppBooking}
                  className="w-full sm:w-auto flex-1 bg-transparent border-2 border-primary text-primary font-label-md text-label-md py-4 px-6 rounded-lg hover:bg-primary-container/10 hover:scale-[1.02] transition-all duration-200 flex items-center justify-center gap-2"
                >
                  <span>Instant Booking via WhatsApp</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function BookPage() {
  return (
    <Suspense fallback={<div className="flex-1 w-full pb-xl flex items-center justify-center">Loading...</div>}>
      <BookPageContent />
    </Suspense>
  )
}
