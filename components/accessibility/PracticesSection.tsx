import { AnimatedSection } from "@/components/shared";
import { cardClass, cardTextClass, cardTitleClass, container, headingClass } from "./shared";

const practices = [
  {
    title: "Keyboard access",
    description: "People should be able to reach and use controls without a mouse and see where focus is.",
  },
  {
    title: "Assistive technology",
    description:
      "Meaningful headings, labels, text alternatives and status information should support screen readers and other assistive technologies.",
  },
  {
    title: "Readable content",
    description: "Clear language, text contrast and logical grouping should make information easier to understand.",
  },
  {
    title: "Flexible layouts",
    description: "Content should adapt to different screen sizes, magnification and user text preferences.",
  },
  {
    title: "Interaction choice",
    description: "Important tasks should not depend on hover, drag gestures, animation or color alone.",
  },
  {
    title: "Testing and feedback",
    description:
      "Accessibility should be evaluated through automated checks, manual testing and appropriate user feedback before and after release.",
  },
];

export default function PracticesSection() {
  return (
    <AnimatedSection className="bg-[#FFFFFF] py-16 lg:py-[96px]">
      <div className={container}>
        <h2 className={headingClass}>Inclusive design practices</h2>

        <div className="mt-[32px] grid grid-cols-1 gap-[24px] md:grid-cols-3">
          {practices.map((item) => (
            <article key={item.title} className={cardClass}>
              <h3 className={cardTitleClass}>{item.title}</h3>
              <p className={cardTextClass}>{item.description}</p>
            </article>
          ))}
        </div>
      </div>
    </AnimatedSection>
  );
}
