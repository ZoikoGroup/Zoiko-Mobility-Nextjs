"use client";

import Image from "next/image";
import { useId, useState } from "react";
import { AnimatedSection } from "@/components/shared";
import { container, headingClass } from "./shared";

const faqs = [
  {
    q: "What are Partner Enquiries?",
    a: "This page helps you find the right route for a new partnership inquiry, a previous submission, or an existing relationship with Zoiko Mobility.",
  },
  {
    q: "How can my organization become a partner?",
    a: "Tell us about your organization and proposed collaboration through our partnership inquiry page. Submitting an inquiry is a request for consideration, not a promise of acceptance.",
  },
  {
    q: "Which partnership areas can I explore?",
    a: "Fleet & Transportation, Technology Partners, Business, Airports & Travel, and Cities & Public Sector.",
  },
  {
    q: "How do I follow up on an inquiry?",
    a: "Keep any acknowledgment you received and use the follow-up instructions provided through the official channel, if available. A separate follow-up channel is not currently listed here.",
  },
  {
    q: "Can I track an inquiry here?",
    a: "No. This page is not a partner account, case tracker, or support submission form.",
  },
  {
    q: "Where do existing partners get help?",
    a: "Use the established contact route for your relationship. Refer to your existing agreement or official relationship communications.",
  },
  {
    q: "Does an inquiry confirm eligibility?",
    a: "No. A partnership inquiry is a request for consideration, not confirmation of eligibility, acceptance, service availability or a commercial agreement.",
  },
  {
    q: "Can I use this page for a ride, safety or privacy concern?",
    a: "No. For ride or driver help, use the relevant operating brand's approved help route. For privacy, security or accessibility, use the relevant corporate guidance. If there is immediate danger, contact local emergency services.",
  },
];

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const baseId = useId();

  return (
    <AnimatedSection>
      <div className="bg-[#F7F7F9] py-16 lg:py-[96px]">
        <div className={container}>
          <h2 className={headingClass}>Partner enquiry questions</h2>

          <div className="mt-[24px] flex max-w-[760px] flex-col gap-[12px]">
            {faqs.map((item, index) => {
              const isOpen = openIndex === index;
              const panelId = `${baseId}-panel-${index}`;
              return (
                <div key={item.q} className="rounded-[12px] border border-[#E1E0E6] bg-[#FFFFFF]">
                  <h3>
                    <button
                      type="button"
                      onClick={() => setOpenIndex(isOpen ? null : index)}
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      className="flex w-full items-center justify-between gap-4 px-[20px] py-[18px] text-left text-[15px] font-semibold leading-normal text-[#1B1830]"
                    >
                      <span>{item.q}</span>
                      <span
                        aria-hidden="true"
                        className={`shrink-0 transition-transform duration-200 ${isOpen ? "rotate-45" : ""}`}
                      >
                        <Image
                          src="/images/partner-enquiries/plus-icon.svg"
                          alt=""
                          width={16}
                          height={16}
                          className="h-4 w-4 shrink-0"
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
                      <p className="px-[20px] pb-[18px] text-[14px] leading-[22.4px] text-[#56536A]">{item.a}</p>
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
