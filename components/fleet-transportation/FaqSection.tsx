"use client";

import Image from "next/image";
import { useId, useState } from "react";
import { AnimatedSection } from "@/components/shared";

const faqs = [
  {
    q: "What is a fleet and transportation partnership?",
    a: "Zoiko Mobility is developing technology intended to connect eligible fleet operators and transportation providers with a coordinated mobility ecosystem. Participation depends on the service, market and approved arrangements.",
  },
  {
    q: "Who can explore a partnership?",
    a: "Fleet operators with existing vehicle and driver capacity, and transportation providers whose operations may connect with mobility technology. Individual drivers can explore DriverXtra.",
  },
  {
    q: "What requirements apply?",
    a: "Requirements depend on the provider, service and applicable local rules. Topics may include operating authority, vehicle and driver responsibilities, insurance, safety and support processes, information security, and technical and commercial fit.",
  },
  {
    q: "Does Zoiko Mobility own the fleet?",
    a: "The intended model is to connect appropriate providers, operating brands and coordination technology, without assuming every vehicle is owned by Zoiko Mobility.",
  },
  {
    q: "Can my systems integrate?",
    a: "Technical requirements depend on the approved partner model. Integration may require agreed data scope, security review and testing. No API or integration availability is asserted here.",
  },
  {
    q: "Where are partnerships available?",
    a: "Partnership availability varies by market. Mobility services must reflect the legal and operating conditions of each market.",
  },
  {
    q: "How do I submit an inquiry?",
    a: "A dedicated inquiry channel for fleet and transportation partners is not confirmed on this page at this time. Explore the wider Partner Ecosystem for more information.",
  },
  {
    q: "Does an inquiry guarantee acceptance?",
    a: "No. Partnership availability depends on your organization's market, service and an approved arrangement.",
  },
];

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const baseId = useId();

  return (
    <AnimatedSection>
      <div className="bg-[#FFFFFF] py-16 lg:py-[96px]">
        <div className="mx-auto w-full max-w-[1240px] px-4 sm:px-6 lg:px-[32px]">
          <h2 className="max-w-[560px] text-[34px] font-bold leading-[40px] tracking-[-0.01em] text-[#1B1830] sm:text-[44px] sm:leading-[50.6px]">
            Fleet and transportation partnership questions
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
                          src="/images/fleet-transportation/plus-icon.svg"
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
