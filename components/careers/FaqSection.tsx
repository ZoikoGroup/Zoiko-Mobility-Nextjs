"use client";

import { useId, useState } from "react";
import { AnimatedSection } from "@/components/shared";

const faqs = [
  {
    q: "What opportunities are available?",
    a: "We can't confirm current openings right now. Check back later, or see the related routes below.",
  },
  {
    q: "How do I apply?",
    a: "When a role is listed, it links to its own official application destination. This site does not accept application documents directly.",
  },
  {
    q: "Can I send my CV here?",
    a: "No. This site does not accept CVs, resumes or other application documents. Use the official recruitment channel once a role is listed.",
  },
  {
    q: "Is driver participation employment?",
    a: "No. Corporate careers and operating-brand driver participation are separate pathways. See Zoiko Rides or DriverXtra for driver information.",
  },
  {
    q: "Where can I work?",
    a: "Location and work arrangement are published per role. They are not available at this time because no current roles are listed.",
  },
  {
    q: "Do you offer remote work or visa sponsorship?",
    a: "This can't be answered while no current roles are listed. Only role-specific published terms can be relied on.",
  },
  {
    q: "How do I request accommodation?",
    a: "A verified accessibility-related recruitment channel is not currently published on this page.",
  },
  {
    q: "How do I check application status?",
    a: "No status lookup is available on this page.",
  },
];

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const baseId = useId();

  return (
    <AnimatedSection className="bg-white py-16 lg:py-24">
      <div className="mx-auto w-full px-4 sm:px-6 lg:px-8" style={{ maxWidth: "800px" }}>
        <h2
          className="text-[24px] font-bold leading-[27.6px] tracking-[-0.01em]"
          style={{ fontSize: "24px", lineHeight: "27.6px", color: "#1B1830" }}
        >
          Common questions
        </h2>

        <div className="pt-6" style={{ paddingTop: "24px" }}>
          {faqs.map((item, index) => {
            const isOpen = openIndex === index;
            const panelId = `${baseId}-panel-${index}`;
            return (
              <div key={item.q} className="border-b" style={{ borderBottom: "1px solid #E1E0E6" }}>
                <h3>
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? null : index)}
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    className="flex w-full items-center justify-between gap-4 py-4 text-left text-[17px] font-semibold leading-[27.2px]"
                    style={{
                      paddingTop: "16px",
                      paddingBottom: "16px",
                      fontSize: "17px",
                      lineHeight: "27.2px",
                      color: "#1B1830",
                    }}
                  >
                    <span>{item.q}</span>
                    <span
                      aria-hidden="true"
                      className={`shrink-0 text-[20px] font-semibold leading-[32px] transition-transform duration-200 ${
                        isOpen ? "rotate-45" : ""
                      }`}
                      style={{ color: "#83808F" }}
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
                      className="pb-4 text-[17px] font-normal leading-[28.05px]"
                      style={{ paddingBottom: "16px", color: "#56536A" }}
                    >
                      {item.a}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </AnimatedSection>
  );
}
