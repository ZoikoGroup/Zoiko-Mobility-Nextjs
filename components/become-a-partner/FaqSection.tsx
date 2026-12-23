"use client";

import Image from "next/image";
import { useId, useState } from "react";
import { AnimatedSection } from "@/components/shared";

const faqs = [
  {
    q: "Who can become a partner?",
    a: "Organizations that may help connect and coordinate mobility, such as fleet operators, technology providers, business buyers, airports and travel hubs, and cities and public-sector bodies.",
  },
  {
    q: "Can I apply for a partnership today?",
    a: "Partnership inquiries are not available through this page at present. Explore our partnership areas for more information.",
  },
  {
    q: "What information is required?",
    a: "If an approved partnership channel becomes available, this page will explain how to share your organization and proposed collaboration.",
  },
  {
    q: "What happens after submission?",
    a: "Opportunities depend on the proposed collaboration, market requirements and approved program scope. Submitting an inquiry would not establish a partnership or guarantee acceptance.",
  },
  {
    q: "How long will review take?",
    a: "No review timeline is confirmed on this page. Review depends on the proposed collaboration and market requirements.",
  },
  {
    q: "Is registration a commercial agreement?",
    a: "No. Submitting an inquiry would not establish a partnership or guarantee acceptance.",
  },
  {
    q: "How is my information used?",
    a: "Partnership inquiries are not collected through this page at present. Explore the Privacy page for information about personal data.",
  },
  {
    q: "Where can existing partners get help?",
    a: "Use your established relationship channel. This page is not a support or incident-reporting service.",
  },
];

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const baseId = useId();

  return (
    <AnimatedSection>
      <div className="bg-[#F7F7F9] py-16 lg:py-[96px]">
        <div className="mx-auto w-full max-w-[1240px] px-4 sm:px-6 lg:px-[32px]">
          <h2 className="max-w-[560px] text-[34px] font-bold leading-[40px] tracking-[-0.01em] text-[#1B1830] sm:text-[44px] sm:leading-[50.6px]">
            Common questions
          </h2>

          <div className="mt-[32px] border-t border-[#E1E0E6]">
            {faqs.map((item, index) => {
              const isOpen = openIndex === index;
              const panelId = `${baseId}-panel-${index}`;
              return (
                <div key={item.q} className="border-b border-[#E1E0E6]">
                  <h3>
                    <button
                      type="button"
                      onClick={() => setOpenIndex(isOpen ? null : index)}
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      className="flex w-full items-center justify-between gap-4 py-[20px] text-left text-[17px] font-semibold leading-normal text-[#1B1830]"
                    >
                      <span>{item.q}</span>
                      <span
                        aria-hidden="true"
                        className={`shrink-0 transition-transform duration-200 ${isOpen ? "rotate-45" : ""}`}
                      >
                        <Image
                          src="/images/become-a-partner/plus-icon.svg"
                          alt=""
                          width={20}
                          height={20}
                          className="h-5 w-5 shrink-0"
                        />
                      </span>
                    </button>
                  </h3>
                  <div
                    id={panelId}
                    className="grid overflow-hidden transition-all duration-300 ease-in-out"
                    style={{ gridTemplateRows: isOpen ? "1fr" : "0fr" }}
                  >
                    <div className="overflow-hidden">
                      <p className="max-w-3xl pb-[20px] text-[15px] leading-[24px] text-[#56536A]">{item.a}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </AnimatedSection>
  );
}
