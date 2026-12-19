import Image from "next/image";
import { AnimatedSection } from "@/components/shared";
import { container, headingClass, AccessibilityArrowLink } from "./shared";

type Route = {
  icon: string;
  title: string;
  paragraphs: string[];
  link?: { label: string; href: string };
};

const routes: Route[] = [
  {
    icon: "/images/accessibility/icon-website-barrier.svg",
    title: "Corporate website barrier",
    paragraphs: ["If this website is difficult to use, find the accessibility feedback options below."],
    link: { label: "Accessibility feedback", href: "#accessibility-feedback" },
  },
  {
    icon: "/images/accessibility/icon-rider-experience.svg",
    title: "Rider experience",
    paragraphs: [
      "For questions about a journey, vehicle or rider-facing experience, check the relevant Zoiko Rides service.",
      "A verified rider accessibility link is not listed here. Use the official Zoiko Rides service you already know.",
    ],
  },
  {
    icon: "/images/accessibility/icon-driver-experience.svg",
    title: "Driver experience",
    paragraphs: [
      "For questions about the driver-facing experience, check DriverXtra's official guidance.",
      "A verified DriverXtra accessibility link is not listed here. Use the official DriverXtra service you already know.",
    ],
  },
  {
    icon: "/images/accessibility/icon-urgent-concern.svg",
    title: "Urgent physical concern",
    paragraphs: ["If you are in immediate danger, contact local emergency services."],
    link: { label: "Explore Safety, for non-emergency information", href: "/safety" },
  },
];

export default function AssistanceSection() {
  return (
    <AnimatedSection className="bg-[#FFFFFF]">
      <div id="find-the-right-assistance" className={`${container} scroll-mt-24 pb-16 lg:pb-[64px]`}>
        <hr className="h-px w-full border-0 bg-[#E1E0E6]" />

        <h2 className={`mt-[56px] ${headingClass}`}>Find the right assistance</h2>

        <div className="mt-[32px] grid grid-cols-1 gap-[24px] md:grid-cols-3">
          {routes.map((item) => (
            <article
              key={item.title}
              className="flex flex-col rounded-[16px] border border-[#E1E0E6] bg-[#FFFFFF] p-[24px]"
            >
              <div className="flex h-[44px] w-[44px] items-center justify-center rounded-[10px] bg-[#EEECF6]">
                <Image src={item.icon} alt="" width={24} height={24} aria-hidden="true" className="h-6 w-6" />
              </div>

              <h3 className="mt-[16px] text-[18px] font-semibold leading-[28.8px] text-[#1B1830]">{item.title}</h3>

              {item.paragraphs.map((text, i) => (
                <p
                  key={text}
                  className={`${i === 0 ? "mt-[8px]" : "mt-[16px]"} text-[14px] font-normal leading-[22.4px] text-[#56536A]`}
                >
                  {text}
                </p>
              ))}

              {item.link && (
                <div className="mt-[12px]">
                  <AccessibilityArrowLink href={item.link.href}>{item.link.label}</AccessibilityArrowLink>
                </div>
              )}
            </article>
          ))}
        </div>
      </div>
    </AnimatedSection>
  );
}
