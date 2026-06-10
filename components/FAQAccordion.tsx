"use client";

import { useState, useEffect } from "react";
import { ChevronDown } from "lucide-react";
import { useSearchParams, useRouter } from "next/navigation";
import clsx from "clsx";

interface FAQ {
  question: string;
  answer: string;
}

export function FAQAccordion({ faqs }: { faqs: FAQ[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const searchParams = useSearchParams();
  const router = useRouter();

  useEffect(() => {
    const faqQuery = searchParams.get("faq");
    if (faqQuery !== null) {
      const idx = parseInt(faqQuery, 10);
      if (!isNaN(idx) && idx >= 0 && idx < faqs.length) {
        setTimeout(() => setOpenIndex(idx), 0);
        
        // Find element and scroll into view smoothly
        setTimeout(() => {
          const element = document.getElementById(`faq-${idx}`);
          if (element) {
            element.scrollIntoView({ behavior: "smooth", block: "center" });
          }
        }, 100);
      }
    }
  }, [searchParams, faqs.length]);

  const toggleFAQ = (index: number) => {
    const newIndex = openIndex === index ? null : index;
    setOpenIndex(newIndex);
    
    const params = new URLSearchParams(searchParams.toString());
    if (newIndex !== null) {
      params.set("faq", newIndex.toString());
    } else {
      params.delete("faq");
    }
    
    router.replace(`?${params.toString()}`, { scroll: false });
  };

  return (
    <div className="space-y-4">
      {faqs.map((faq, index) => {
        const isOpen = openIndex === index;

        return (
          <div
            key={index}
            id={`faq-${index}`}
            className="bg-surface rounded-lg border border-outline-variant p-md overflow-hidden transition-colors"
          >
            <button
              className="w-full font-label-md text-label-md text-on-surface flex justify-between items-center text-left focus:outline-none"
              onClick={() => toggleFAQ(index)}
              aria-expanded={isOpen}
            >
              <span className="pr-4">{faq.question}</span>
              <ChevronDown
                className={clsx(
                  "w-5 h-5 flex-shrink-0 transition-transform duration-300",
                  isOpen && "rotate-180"
                )}
              />
            </button>
            <div
              className={clsx(
                "grid transition-all duration-300 ease-in-out",
                isOpen ? "grid-rows-[1fr] opacity-100 mt-4" : "grid-rows-[0fr] opacity-0 mt-0"
              )}
            >
              <div className="overflow-hidden">
                <p className="font-body-md text-body-md text-on-surface-variant">
                  {faq.answer}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
