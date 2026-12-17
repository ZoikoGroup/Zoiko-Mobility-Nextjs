import { AnimatedSection } from "@/components/shared";
import { SafetyArrowLink } from "./shared";

const topics = [
  {
    title: "Privacy",
    description: "Responsible handling of personal information.",
    linkLabel: "Explore Privacy",
    href: "/safety-and-trust/privacy",
  },
  {
    title: "Security",
    description: "Protection of systems and accounts.",
    linkLabel: "Explore Security",
    href: "/safety-and-trust/security",
  },
  {
    title: "Accessibility",
    description: "Inclusive digital experiences.",
    linkLabel: "Explore Accessibility",
    href: "/safety-and-trust/accessibility",
  },
  {
    title: "Responsible Technology",
    description: "Accountability and oversight.",
    linkLabel: "Explore Responsible Technology",
    href: "/safety-and-trust/responsible-technology",
  },
];

export default function ExploreTrustSection() {
  return (
    <AnimatedSection className="bg-[#FFFFFF] py-16 lg:py-[96px]">
      <div className="mx-auto w-full max-w-[1240px] px-4 sm:px-6 lg:px-[32px]">
        <h2 className="max-w-[640px] text-[32px] font-bold leading-[38px] tracking-[-0.01em] text-[#1B1830] sm:text-[40px] sm:leading-[46px]">
          Explore Safety &amp; Trust
        </h2>

        <div className="mt-[32px] grid grid-cols-1 gap-[24px] md:grid-cols-2">
          {topics.map((item) => (
            <article key={item.title} className="rounded-[16px] border border-[#E1E0E6] bg-[#FFFFFF] p-[24px]">
              <h3 className="text-[16px] font-semibold leading-[25.6px] text-[#1B1830]">{item.title}</h3>
              <p className="mt-[8px] text-[15px] font-normal leading-[24px] text-[#56536A]">{item.description}</p>
              <div className="mt-[16px]">
                <SafetyArrowLink href={item.href}>{item.linkLabel}</SafetyArrowLink>
              </div>
            </article>
          ))}
        </div>
      </div>
    </AnimatedSection>
  );
}
