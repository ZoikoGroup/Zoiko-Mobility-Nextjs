"use client";

import { useId, useState } from "react";
import { AnimatedSection } from "@/components/shared";

const faqs = [
  {
    q: "What is an expression of interest?",
    a: "A non-binding indication that your organization may wish to discuss a future collaboration.",
  },
  {
    q: "Is this a live partnership application?",
    a: "No. An expression of interest does not confirm eligibility, onboarding or acceptance.",
  },
  {
    q: "Can I register in any market?",
    a: "Only where the relevant scope has an authorized interest program.",
  },
  {
    q: "Does this guarantee a launch or response date?",
    a: "No. Do not infer any timeline or guaranteed follow-up.",
  },
  {
    q: "What should I provide?",
    a: "A high-level description of your organization and proposed collaboration; avoid confidential or sensitive data.",
  },
  {
    q: "Is interest registration a tender submission?",
    a: "No. Follow the applicable official procurement process.",
  },
  {
    q: "Can I receive updates?",
    a: "Only if an approved optional updates mechanism is offered and you choose it.",
  },
  {
    q: "How do I follow up?",
    a: "Use an authorized relationship or Partner Enquiries route where available. There is no unverified status portal.",
  },
];

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const baseId = useId();

  return (
    <AnimatedSection>
      <div className="bg-[#F7F7F9] py-16 lg:py-24" style={{ backgroundColor: "#F7F7F9" }}>
        <div className="mx-auto w-full px-4 sm:px-6 lg:px-8" style={{ maxWidth: "1240px" }}>
          <h2
            className="text-[34px] font-bold leading-[40px] tracking-[-0.01em] sm:text-[44px] sm:leading-[50.6px]"
            style={{ maxWidth: "560px", color: "#1B1830" }}
          >
            Common questions
          </h2>

          <div
            className="flex w-full flex-col gap-3 pt-7"
            style={{ paddingTop: "28px", maxWidth: "760px", rowGap: "12px" }}
          >
            {faqs.map((item, index) => {
              const isOpen = openIndex === index;
              const panelId = `${baseId}-panel-${index}`;
              return (
                <div
                  key={item.q}
                  className="rounded-xl border bg-white px-5 py-1"
                  style={{
                    borderRadius: "12px",
                    border: "1px solid #E1E0E6",
                    backgroundColor: "#FFFFFF",
                    padding: "4px 20px",
                  }}
                >
                  <h3>
                    <button
                      type="button"
                      onClick={() => setOpenIndex(isOpen ? null : index)}
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      className="flex w-full items-center justify-between gap-4 py-4 text-left text-[16px] font-semibold leading-[25.6px]"
                      style={{
                        paddingTop: "16px",
                        paddingBottom: "16px",
                        fontSize: "16px",
                        lineHeight: "25.6px",
                        color: "#1B1830",
                      }}
                    >
                      <span>{item.q}</span>
                      <span
                        aria-hidden="true"
                        className={`shrink-0 text-[20px] font-normal leading-[32px] transition-transform duration-200 ${
                          isOpen ? "rotate-45" : ""
                        }`}
                        style={{ color: "#56536A" }}
                      >
                        +
                      </span>
                    </button>
                  </h3>
                  <div
                    id={panelId}
                    className="grid overflow-hidden transition-all duration-300 ease-in-out"
                    style={{ gridTemplateRows: isOpen ? "1fr" : "0fr" }}
                  >
                    <div className="overflow-hidden">
                      <p
                        className="pb-[18px] text-[17px] font-normal leading-[27.2px]"
                        style={{ maxWidth: "718.4px", paddingBottom: "18px", color: "#56536A" }}
                      >
                        {item.a}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="pt-12" style={{ paddingTop: "48px" }}>
            <hr
              className="h-px w-full border-0"
              style={{ height: "1px", width: "100%", border: 0, backgroundColor: "#E1E0E6" }}
            />
          </div>
        </div>
      </div>
    </AnimatedSection>
  );
}
