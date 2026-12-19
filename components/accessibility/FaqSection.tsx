"use client";

import Image from "next/image";
import { useId, useState } from "react";
import { AnimatedSection } from "@/components/shared";

const faqs = [
  {
    q: "What accessibility standard does Zoiko Mobility target?",
    a: "Our digital design target is WCAG 2.2 Level AA, with stronger internal interaction targets where practical.",
  },
  {
    q: "Does that mean every page is fully accessible?",
    a: "No. A target is not the same as a verified conformance result. Scope and actual testing information should be published only after review.",
  },
  {
    q: "Can I use the site without a mouse?",
    a: "Our design practices aim for people to be able to reach and use controls with a keyboard and see where focus is. If you find a barrier, please use the accessibility feedback information on this page.",
  },
  {
    q: "Are all Zoiko Rides journeys accessible?",
    a: "Accessible transportation depends on actual vehicles, services, local rules and approved partner capabilities. Check the official Zoiko Rides service you already know for current options.",
  },
  {
    q: "Where can drivers find accessibility assistance?",
    a: "For questions about the driver-facing experience, check DriverXtra's official guidance through the official DriverXtra service you already know.",
  },
  {
    q: "How can I report a website barrier?",
    a: "Use the verified feedback option when available. A verified corporate accessibility feedback channel is not listed here at present. You do not need to disclose a diagnosis or medical history to explain a barrier.",
  },
  {
    q: "Can I request an alternative format?",
    a: "Requests for alternative formats can be made through a verified accessibility feedback channel when one is listed. For rider or driver services, use the official operating-brand support channel you already know.",
  },
  {
    q: "Is this a legal accessibility statement?",
    a: "This page describes our accessibility approach and design target. Verified accessibility assessment details are not published on this page at present.",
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
            Accessibility questions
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
                          src="/images/accessibility/plus-icon.svg"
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
