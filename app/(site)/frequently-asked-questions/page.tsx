import type { Metadata } from "next";
import { FaqBrowser } from "@/components/frequently-asked-questions";
import { Band, container, ResourceCards, type ResourceCard } from "@/components/media-resources/shared";
import { HeroIntro } from "@/components/newsroom";

export const metadata: Metadata = {
  title: "Frequently Asked Questions | Zoiko Mobility",
  description: "Answers about Zoiko Mobility, its brands, partnerships and corporate information.",
};

const resources: ResourceCard[] = [
  {
    title: "About Zoiko Mobility",
    description: "Learn more about the company.",
    linkLabel: "Explore About",
    href: "/about-us",
  },
  {
    title: "Contact",
    description: "Find the right verified route.",
    linkLabel: "Explore Contact",
    href: "/company/contact",
  },
  {
    title: "Become a Partner",
    description: "Explore partnership opportunities.",
    linkLabel: "Explore Become a Partner",
    href: "/become-a-partner",
  },
];

export default function FrequentlyAskedQuestionsPage() {
  return (
    <>
      <section className="bg-[#FFFFFF] pt-16 pb-[64px] lg:pt-[96px] lg:pb-[96px]">
        <div className={container}>
          <HeroIntro
            title="Frequently asked questions"
            lead="Answers about Zoiko Mobility, its brands, partnerships and corporate information."
            image={{
              src: "/images/frequently-asked-questions/hero-question-mark.webp",
              alt: "A paper craft speech bubble with a large question mark, representing frequently asked questions.",
              width: 654,
              height: 490,
            }}
          />
          <hr className="mt-[32px] mb-[32px] h-px w-full border-0 bg-[#E1E0E6]" />
          <FaqBrowser />
        </div>
      </section>
      <Band tone="grey">
        <ResourceCards title="Still need help?" items={resources} />
      </Band>
    </>
  );
}
