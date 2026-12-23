"use client";

import Image from "next/image";
import { useId, useState } from "react";
import { AnimatedSection } from "@/components/shared";

const faqs = [
  {
    q: "What is driver technology?",
    a: "Driver technology is technology designed around the people and transportation partners who provide mobility services, considering their time, decisions, safety and operating conditions.",
  },
  {
    q: "What is DriverXtra?",
    a: "DriverXtra is Zoiko Mobility's driver-focused operating brand. Participation and available services vary by market and operating-brand requirements.",
  },
  {
    q: "How do I participate as a driver?",
    a: "Start by understanding what participation involves, then review current requirements and terms through DriverXtra where available in your market.",
  },
  {
    q: "Which driver tools are available?",
    a: "Available tools depend on the market and the operating brand's approved offering. Refer to DriverXtra for current information.",
  },
  {
    q: "Does Zoiko Mobility guarantee driver earnings?",
    a: "No. Zoiko Mobility believes durable rider value cannot depend on making driver participation unsustainable, but this is a principle, not an earnings guarantee or employment-status statement.",
  },
  {
    q: "How does Zoiko Mobility approach automated decisions?",
    a: "Automation should operate within defined rules appropriate to the significance of the decision. Where decisions materially affect people, appropriate review and human governance should exist.",
  },
  {
    q: "Where can I get help or request review?",
    a: "Support and review pathways are provided through the relevant operating brand where implemented. Refer to DriverXtra for the options available in your market.",
  },
  {
    q: "Can fleets work with Zoiko Mobility?",
    a: "Eligible fleet and transportation partners can explore partnership models through the Partners section where approved programs are available.",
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
            Questions about driver technology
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
                          src="/images/driver-technology/plus-icon.svg"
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
