"use client";

import Image from "next/image";
import { useId, useState } from "react";
import { AnimatedSection } from "@/components/shared";

const faqs = [
  {
    q: "What is the Zoiko Mobility partner ecosystem?",
    a: "The partner ecosystem describes how eligible fleet operators, transportation providers and other organizations may connect within a coordinated mobility ecosystem, subject to approved arrangements and local requirements.",
  },
  {
    q: "Who can participate?",
    a: "Eligible fleet and transportation providers, technology partners, businesses, travel settings and public sector organizations may explore the pathway relevant to them. Participation depends on fit, readiness and local requirements.",
  },
  {
    q: "How do fleet providers connect?",
    a: "Fleet and transportation providers can explore the Fleet & Transportation pathway to understand how eligible providers may participate.",
  },
  {
    q: "Does Zoiko Mobility own the vehicles?",
    a: "Partner organizations may provide transportation capacity. Zoiko Mobility's intended role is coordination through governed platform capabilities.",
  },
  {
    q: "Are integrations currently available?",
    a: "Integrations are considered only where approved. Integration design should define the information exchanged, access boundaries, operational responsibilities, error handling and governance.",
  },
  {
    q: "What does Zoiko Mobility review?",
    a: "Eligibility, insurance, operational capacity, licensing, data protection and local rules are assessed where applicable. This is not a qualification decision or offer.",
  },
  {
    q: "How can my organization enquire?",
    a: "There isn't a single application on this page. Choose the partnership pathway that matches your organization for the destination that applies.",
  },
  {
    q: "Is submitting interest an acceptance?",
    a: "No. Submitting interest does not confirm eligibility, acceptance, commercial terms or service availability.",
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
            Partner ecosystem questions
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
                          src="/images/partner-ecosystem/plus-icon.svg"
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
