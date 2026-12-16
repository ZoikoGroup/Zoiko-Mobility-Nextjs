"use client";

import { useId, useState } from "react";
import { AnimatedSection } from "@/components/shared";
import { FigmaPlusIcon } from "./shared";

const faqs = [
  {
    q: "What is Zoiko Rides?",
    a: "Zoiko Rides is the rider-facing operating brand of Zoiko Mobility Inc, a Zoiko Group company, designed around people who need transportation.",
  },
  {
    q: "Is Zoiko Rides the same as Zoiko Mobility?",
    a: "No. Zoiko Mobility Inc is the parent mobility technology company, while Zoiko Rides is its rider-facing operating brand.",
  },
  {
    q: "How is Zoiko Rides related to DriverXtra?",
    a: "Zoiko Rides and DriverXtra are distinct operating brands within Zoiko Mobility Inc. Zoiko Rides serves riders, while DriverXtra focuses on drivers and transportation partners.",
  },
  {
    q: "What is Zoiko Rides designed to do?",
    a: "Zoiko Rides is designed to help riders discover eligible transportation options, request and plan journeys, and manage eligible journeys where supported by the product.",
  },
  {
    q: "Can I book a ride on this page?",
    a: "No. Current service information is not available on this corporate page. Any booking, account or payment action belongs on the relevant Zoiko Rides product platform.",
  },
  {
    q: "Where is Zoiko Rides available?",
    a: "Product and service availability varies by market and is subject to applicable local requirements. Refer to the relevant Zoiko Rides experience for current information.",
  },
  {
    q: "Can I schedule a ride?",
    a: "Journey-request and planning options depend on the market and features supported by the relevant Zoiko Rides platform.",
  },
  {
    q: "Where can I find prices?",
    a: "Pricing, eligibility and service terms vary by market and should be checked on the relevant Zoiko Rides product experience.",
  },
  {
    q: "How do I get help with a ride?",
    a: "Ride support and journey-related assistance are provided through the relevant Zoiko Rides experience or Zoiko Mobility support channels.",
  },
  {
    q: "What if I want to drive?",
    a: "Drivers and transportation partners can explore DriverXtra, Zoiko Mobility's driver-focused operating brand.",
  },
  {
    q: "How does Zoiko Mobility approach trust?",
    a: "Zoiko Mobility treats safety, privacy, security, accessibility and responsible technology as design and operating requirements across its brands.",
  },
  {
    q: "How can my organization work with Zoiko Mobility?",
    a: "Organizations can explore the corporate Partners destination for relevant partnership information, subject to program availability.",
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
            className="text-[34px] font-bold leading-[40px] tracking-[-0.01em] text-[#1B1830] sm:text-[44px] sm:leading-[50.6px]"
            style={{ maxWidth: "560px" }}
          >
            Questions about Zoiko Rides
          </h2>

          <div className="mt-8 border-t border-[#E1E0E6]" style={{ borderColor: "#E1E0E6" }}>
            {faqs.map((item, index) => {
              const isOpen = openIndex === index;
              const panelId = `${baseId}-panel-${index}`;
              return (
                <div key={item.q} className="border-b border-[#E1E0E6]" style={{ borderColor: "#E1E0E6" }}>
                  <h3>
                    <button
                      type="button"
                      onClick={() => setOpenIndex(isOpen ? null : index)}
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      className="flex w-full items-center justify-between gap-4 py-5 text-left text-[17px] font-semibold leading-normal text-[#1B1830]"
                    >
                      <span>{item.q}</span>
                      <span
                        aria-hidden="true"
                        className={`shrink-0 transition-transform duration-200 ${isOpen ? "rotate-45" : ""}`}
                      >
                        <FigmaPlusIcon />
                      </span>
                    </button>
                  </h3>
                  <div
                    id={panelId}
                    className="grid overflow-hidden transition-all duration-300 ease-in-out"
                    style={{ gridTemplateRows: isOpen ? "1fr" : "0fr" }}
                  >
                    <div className="overflow-hidden">
                      <p className="max-w-3xl pb-5 text-[15px] leading-6 text-[#56536A]" style={{ color: "#56536A" }}>
                        {item.a}
                      </p>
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
