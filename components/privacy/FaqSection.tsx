"use client";

import Image from "next/image";
import { useId, useState } from "react";
import { AnimatedSection } from "@/components/shared";

const faqs = [
  {
    q: "How does Zoiko Mobility approach privacy?",
    a: "Privacy is considered when designing technology and defining how information is used, guided by defined purposes, data minimization, transparency, appropriate access and retention awareness.",
  },
  {
    q: "Is this the Privacy Notice?",
    a: "No. This page explains our corporate approach to privacy. For the details that apply to you, read the relevant privacy notice for the service or website you use.",
  },
  {
    q: "Which notice should I read?",
    a: "Read the notice for the service or website you are using. The company relationship alone does not determine which notice covers you.",
  },
  {
    q: "How can I make a privacy request?",
    a: "Use the instructions in the relevant notice to find the correct contact or request process. Do not send personal information through this overview.",
  },
  {
    q: "Can I change cookie settings?",
    a: "Where preference controls are available, you can revisit your cookie settings. The relevant notices explain applicable options and how to exercise them.",
  },
  {
    q: "Do the same choices apply everywhere?",
    a: "Not necessarily. Your options may depend on the service, responsible entity, market and applicable requirements.",
  },
  {
    q: "Does Zoiko Mobility share my data?",
    a: "Information practices vary by service and market, and transportation providers and other partners may have their own responsibilities. Read the applicable notice to understand the relevant arrangements.",
  },
  {
    q: "How can I learn about security and responsible technology?",
    a: "Explore the Security and Responsible Technology pages to learn how Zoiko Mobility approaches the protection of systems and accounts, and oversight of automated decisions.",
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
            Privacy questions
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
                          src="/images/privacy/plus-icon.svg"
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
