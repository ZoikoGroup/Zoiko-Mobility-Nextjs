import Image from "next/image";
import { AnimatedSection } from "@/components/shared";

const tools = [
  {
    icon: "/images/driver-technology/icon-clarity.svg",
    title: "Clarity",
    description: "Drivers should be able to understand relevant information and material terms.",
  },
  {
    icon: "/images/driver-technology/icon-coordination.svg",
    title: "Coordination",
    description: "Technology should help people and transportation partners coordinate participation.",
  },
  {
    icon: "/images/driver-technology/icon-support-pathways.svg",
    title: "Support pathways",
    description: "Participants should know where to find relevant assistance or review options.",
  },
];

export default function ToolsSection() {
  return (
    <AnimatedSection className="bg-[#FFFFFF] py-16 lg:py-[96px]">
      <div className="mx-auto w-full max-w-[1240px] px-4 sm:px-6 lg:px-[32px]">
        <h2 className="max-w-[640px] text-[32px] font-bold leading-[38px] tracking-[-0.01em] text-[#1B1830] sm:text-[40px] sm:leading-[46px]">
          Tools should make participation easier to understand and coordinate
        </h2>

        <div className="mt-[32px] grid grid-cols-1 gap-[24px] md:grid-cols-3">
          {tools.map((item) => (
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
    </AnimatedSection>
  );
}
