import Image from "next/image";
import { AnimatedSection } from "@/components/shared";
import { container, headingClass, leadClass } from "./shared";

const unconfirmed =
  "We cannot confirm an applicable privacy link here. Please use the privacy information provided on the official website for the service you use.";

const notices = [
  {
    icon: "/images/privacy/icon-zoiko-mobility-notice.svg",
    title: "Zoiko Mobility",
    description: "Information about the corporate website and applicable parent-company activities.",
  },
  {
    icon: "/images/privacy/icon-zoiko-rides-notice.svg",
    title: "Zoiko Rides",
    description: "Privacy information for the rider-facing experience, where applicable.",
  },
  {
    icon: "/images/privacy/icon-driverxtra-notice.svg",
    title: "DriverXtra",
    description: "Privacy information for the driver-focused experience, where applicable.",
  },
];

export default function NoticesSection() {
  return (
    <AnimatedSection className="bg-[#FFFFFF]">
      <div id="privacy-information" className={`${container} scroll-mt-24 pb-16 lg:pb-[64px]`}>
        <hr className="h-px w-full border-0 bg-[#E1E0E6]" />

        <h2 className={`mt-[56px] ${headingClass}`}>Privacy information for your experience</h2>

        <p className={leadClass}>
          Choose the service or website you are using. Each notice explains the applicable information practices and
          contact options. The company relationship alone does not determine which notice covers you.
        </p>

        <div className="mt-[32px] grid grid-cols-1 gap-[24px] md:grid-cols-3">
          {notices.map((item) => (
            <article key={item.title} className="flex flex-col rounded-[16px] border border-[#E1E0E6] bg-[#FFFFFF] p-[24px]">
              <div className="flex h-[44px] w-[44px] items-center justify-center rounded-[10px] bg-[#EEECF6]">
                <Image src={item.icon} alt="" width={24} height={24} aria-hidden="true" className="h-6 w-6" />
              </div>

              <h3 className="mt-[16px] text-[18px] font-semibold leading-[28.8px] text-[#1B1830]">{item.title}</h3>

              <p className="mt-[8px] text-[14px] font-normal leading-[22.4px] text-[#56536A]">{item.description}</p>

              <p className="mt-[16px] text-[14px] font-normal leading-[22.4px] text-[#56536A]">{unconfirmed}</p>
            </article>
          ))}
        </div>
      </div>
    </AnimatedSection>
  );
}
