import { AnimatedSection } from "@/components/shared";
import { AccessibilityArrowLink, cardClass, cardTextClass, cardTitleClass, container, headingClass } from "./shared";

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
    title: "Security",
    description: "Protection of systems and accounts.",
    linkLabel: "Explore Security",
    href: "/security",
  },
  {
    title: "Responsible Technology",
    description: "Accountability and oversight for automated decisions.",
    linkLabel: "Explore Responsible Technology",
    href: "/responsible-technology",
  },
];

export default function TrustSection() {
  return (
    <AnimatedSection className="bg-[#FFFFFF] py-16 lg:py-[96px]">
      <div className={container}>
        <h2 className={headingClass}>Related trust topics</h2>

        <div className="mt-[32px] grid grid-cols-1 gap-[24px] md:grid-cols-3">
          {topics.map((item) => (
            <article key={item.title} className={cardClass}>
              <h3 className={cardTitleClass}>{item.title}</h3>
              <p className={cardTextClass}>{item.description}</p>
              <div className="mt-[12px]">
                <AccessibilityArrowLink href={item.href}>{item.linkLabel}</AccessibilityArrowLink>
              </div>
            </article>
          ))}
        </div>
      </div>
    </AnimatedSection>
  );
}
