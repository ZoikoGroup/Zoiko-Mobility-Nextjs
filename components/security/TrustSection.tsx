import { AnimatedSection } from "@/components/shared";
import { container, headingClass, SecurityArrowLink } from "./shared";

const topics = [
  {
    title: "Safety",
    description: "How we approach safety as an operating discipline.",
    linkLabel: "Explore Safety",
    href: "/safety",
  },
  {
    title: "Privacy",
    description: "Responsible handling of personal information.",
    linkLabel: "Explore Privacy",
    href: "/privacy",
  },
  {
    title: "Accessibility",
    description: "Inclusive digital experiences.",
    linkLabel: "Explore Accessibility",
    href: "/safety-and-trust/accessibility",
  },
  {
    title: "Responsible Technology",
    description: "Accountability and oversight for automated decisions.",
    linkLabel: "Explore Responsible Technology",
    href: "/safety-and-trust/responsible-technology",
  },
];

export default function TrustSection() {
  return (
    <AnimatedSection className="bg-[#FFFFFF] py-16 lg:py-[96px]">
      <div className={container}>
        <h2 className={headingClass}>Related trust topics</h2>

        <div className="mt-[32px] grid grid-cols-1 gap-[24px] md:grid-cols-3">
          {topics.map((item) => (
            <article key={item.title} className="rounded-[16px] border border-[#E1E0E6] bg-[#FFFFFF] p-[24px]">
              <h3 className="text-[16px] font-semibold leading-[25.6px] text-[#1B1830]">{item.title}</h3>
              <p className="mt-[8px] text-[14px] font-normal leading-[22.4px] text-[#56536A]">{item.description}</p>
              <div className="mt-[12px]">
                <SecurityArrowLink href={item.href}>{item.linkLabel}</SecurityArrowLink>
              </div>
            </article>
          ))}
        </div>
      </div>
    </AnimatedSection>
  );
}
