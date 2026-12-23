"use client";

import Image from "next/image";
import { useId, useState } from "react";
import { AnimatedSection } from "@/components/shared";

const faqs = [
  {
    q: "How does Zoiko Mobility approach security?",
    a: "Security considers the appropriate technical and organizational protection of accounts, identities, transactions, integrations and mobility systems. Specific controls are described only when verified and applicable.",
  },
  {
    q: "Is this an account support page?",
    a: "No. For a rider or driver account concern, use the relevant operating brand's verified support channel through the official app or website you already trust.",
  },
  {
    q: "What should I do with a suspicious message?",
    a: "Do not follow unexpected links or share passwords, one-time codes or payment details. Verify independently through a known official source, and do not use contact details from the suspicious message.",
  },
  {
    q: "How can I report a vulnerability?",
    a: "Use an authorized disclosure channel only if listed. A verified responsible-disclosure channel is not listed on this page, so do not send sensitive technical information through general contact channels.",
  },
  {
    q: "Does Zoiko Mobility offer a bug bounty?",
    a: "No bug bounty program is listed on this page. Any program would be described only when verified and available.",
  },
  {
    q: "Can I see security certifications?",
    a: "Public security information should reflect verified evidence and its scope. Certifications are referenced only where verified and applicable.",
  },
  {
    q: "Where do I ask about personal data?",
    a: "Explore the Privacy page to find information about personal data and the applicable privacy notices.",
  },
  {
    q: "How can partners discuss security requirements?",
    a: "Organizations evaluating a partnership may use the approved partnership channel to discuss applicable assurance requirements.",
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
            Security questions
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
                          src="/images/security/plus-icon.svg"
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
