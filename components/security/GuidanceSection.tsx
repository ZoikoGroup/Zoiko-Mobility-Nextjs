import Image from "next/image";
import { AnimatedSection } from "@/components/shared";
import { container, headingClass, SecurityArrowLink } from "./shared";

const routes = [
  {
    icon: "/images/security/icon-account-concern.svg",
    title: "Account concern",
    description:
      "For a rider or driver account concern, use the relevant operating brand's verified support channel.",
    linkLabel: "Find product support",
    href: "#protect-your-account",
  },
  {
    icon: "/images/security/icon-suspicious-communication.svg",
    title: "Suspicious communication",
    description:
      "Do not follow unexpected links or share passwords, one-time codes or payment details. Verify independently through a known official source.",
    linkLabel: "Verify a communication",
    href: "#protect-your-account",
  },
  {
    icon: "/images/security/icon-suspected-vulnerability.svg",
    title: "Suspected vulnerability",
    description: "Use an authorized disclosure channel only if listed.",
    linkLabel: "Responsible disclosure",
    href: "#responsible-disclosure",
  },
  {
    icon: "/images/security/icon-privacy-question.svg",
    title: "Privacy question",
    description: "Find information about personal data and applicable notices.",
    linkLabel: "Explore Privacy",
    href: "/privacy",
  },
  {
    icon: "/images/security/icon-physical-danger.svg",
    title: "Immediate physical danger",
    description: "Contact local emergency services.",
    linkLabel: "Explore Safety, for non-emergency guidance",
    href: "/safety",
  },
];

export default function GuidanceSection() {
  return (
    <AnimatedSection className="bg-[#FFFFFF]">
      <div id="choose-the-right-guidance" className={`${container} scroll-mt-24 pb-16 lg:pb-[64px]`}>
        <hr className="h-px w-full border-0 bg-[#E1E0E6]" />

        <h2 className={`mt-[56px] ${headingClass}`}>Choose the right guidance</h2>

        <div className="mt-[32px] grid grid-cols-1 gap-[24px] md:grid-cols-3">
          {routes.map((item) => (
            <article key={item.title} className="flex flex-col rounded-[16px] border border-[#E1E0E6] bg-[#FFFFFF] p-[24px]">
              <div className="flex h-[44px] w-[44px] items-center justify-center rounded-[10px] bg-[#EEECF6]">
                <Image src={item.icon} alt="" width={24} height={24} aria-hidden="true" className="h-6 w-6" />
              </div>

              <h3 className="mt-[16px] text-[18px] font-semibold leading-[28.8px] text-[#1B1830]">{item.title}</h3>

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
