import Image from "next/image";
import { AnimatedSection } from "@/components/shared";

const needs = [
  {
    icon: "/images/business-mobility/icon-employee-mobility.svg",
    title: "Employee mobility",
    description:
      "Consider transportation needs associated with workplaces, meetings and business travel. Define eligible journeys and local requirements before arranging a service.",
  },
  {
    icon: "/images/business-mobility/icon-customer-mobility.svg",
    title: "Customer mobility",
    description:
      "Consider how transportation could support customer access to relevant business locations, subject to service scope.",
  },
  {
    icon: "/images/business-mobility/icon-guest-mobility.svg",
    title: "Guest mobility",
    description:
      "Plan for visitor or guest transportation needs, including timing, accessibility and the arrangements required at the destination.",
  },
  {
    icon: "/images/business-mobility/icon-partner-mobility.svg",
    title: "Partner mobility",
    description:
      "Identify how transport providers and organizational partners may coordinate eligible transportation requirements through approved arrangements.",
  },
];

export default function OrganizationNeedsSection() {
  return (
    <AnimatedSection>
      <div className="bg-[#F7F7F9] py-16 lg:py-[96px]">
        <div className="mx-auto w-full max-w-[1240px] px-4 sm:px-6 lg:px-[32px]">
          <h2 className="max-w-[640px] text-[32px] font-bold leading-[38px] tracking-[-0.01em] text-[#1B1830] sm:text-[40px] sm:leading-[46px]">
            Different organizations, different mobility needs
          </h2>

          <div className="mt-[32px] grid grid-cols-1 gap-[24px] md:grid-cols-2">
            {needs.map((item) => (
              <article
                key={item.title}
                className="flex flex-col rounded-[16px] border border-[#E1E0E6] bg-[#FFFFFF] p-[24px] pb-[32px]"
              >
                <div className="flex h-[44px] w-[44px] items-center justify-center rounded-[10px] bg-[#EEECF6]">
                  <Image src={item.icon} alt="" width={24} height={24} aria-hidden="true" className="h-6 w-6" />
                </div>

                <h3 className="mt-[16px] text-[18px] font-semibold leading-[28.8px] text-[#1B1830]">{item.title}</h3>

                <p className="mt-[8px] text-[15px] font-normal leading-[24px] text-[#56536A]">{item.description}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </AnimatedSection>
  );
}
