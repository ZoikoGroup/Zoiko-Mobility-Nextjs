import Image from "next/image";
import { AnimatedSection } from "@/components/shared";

const requirements = [
  {
    icon: "/images/ride-platforms/icon-everyday-journeys.svg",
    title: "Everyday journeys",
    description: "Mobility can connect people to work, family and communities.",
  },
  {
    icon: "/images/ride-platforms/icon-organizational-journeys.svg",
    title: "Organizational journeys",
    description: "Businesses may have distinct transportation requirements.",
  },
];

export default function JourneyRequirementsSection() {
  return (
    <AnimatedSection>
      <div className="bg-[#F7F7F9] py-16 lg:py-[96px]">
        <div className="mx-auto w-full max-w-[1240px] px-4 sm:px-6 lg:px-[32px]">
          <h2 className="max-w-[600px] text-[32px] font-bold leading-[38px] tracking-[-0.01em] text-[#1B1830] sm:text-[40px] sm:leading-[46px]">
            Different journeys, different requirements
          </h2>

          <div className="mt-[32px] grid grid-cols-1 gap-[32px] md:grid-cols-2">
            {requirements.map((item) => (
              <article
                key={item.title}
                className="flex flex-col rounded-[16px] border border-[#E1E0E6] bg-[#FFFFFF] p-[24px]"
              >
                <div className="flex h-[44px] w-[44px] items-center justify-center rounded-[10px] bg-[#EEECF6]">
                  <Image src={item.icon} alt="" width={24} height={24} aria-hidden="true" className="h-6 w-6" />
                </div>

                <h4 className="mt-[16px] text-[18px] font-semibold leading-[28.8px] text-[#1B1830]">{item.title}</h4>

                <p className="mt-[8px] text-[15px] font-normal leading-[24px] text-[#56536A]">{item.description}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </AnimatedSection>
  );
}
