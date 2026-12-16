import Image from "next/image";
import { AnimatedSection } from "@/components/shared";
import { RidePlatformArrowLink } from "./shared";

const participants = [
  {
    icon: "/images/ride-platforms/icon-riders.svg",
    title: "Riders",
    description: "Need clear information to understand and access eligible transportation.",
    linkLabel: "Explore Zoiko Rides",
    href: "/zoiko-rides",
  },
  {
    icon: "/images/ride-platforms/icon-drivers.svg",
    title: "Drivers",
    description: "Professional participants whose time, decisions and operating realities matter to mobility.",
    linkLabel: "Explore DriverXtra",
    href: "/driverxtra",
  },
  {
    icon: "/images/ride-platforms/icon-transport-partners.svg",
    title: "Transport partners",
    description: "Eligible transport partners may help provide capacity where authorized.",
    linkLabel: "Explore Fleet & Transportation",
    href: "/partners/fleet-and-transportation",
  },
];

export default function CoordinationSection() {
  return (
    <AnimatedSection className="bg-[#FFFFFF] py-16 lg:py-[96px]">
      <div className="mx-auto w-full max-w-[1240px] px-4 sm:px-6 lg:px-[32px]">
        <div className="max-w-[640px]">
          <h2 className="text-[32px] font-bold leading-[38px] tracking-[-0.01em] text-[#1B1830] sm:text-[40px] sm:leading-[46px]">
            Journeys depend on people and coordination
          </h2>

          <p className="mt-[12px] text-[20px] font-normal leading-[33px] text-[#56536A]">
            Riders need clear information; drivers are professional participants; eligible transport partners may help
            provide capacity where authorized.
          </p>
        </div>

        <div className="mt-[32px] grid grid-cols-1 gap-[24px] md:grid-cols-3">
          {participants.map((item) => (
            <article
              key={item.title}
              className="flex flex-col rounded-[16px] border border-[#E1E0E6] bg-[#FFFFFF] p-[24px]"
            >
              <div className="flex h-[44px] w-[44px] items-center justify-center rounded-[10px] bg-[#EEECF6]">
                <Image src={item.icon} alt="" width={24} height={24} aria-hidden="true" className="h-6 w-6" />
              </div>

              <h4 className="mt-[16px] text-[18px] font-semibold leading-[28.8px] text-[#1B1830]">{item.title}</h4>

              <p className="mt-[8px] flex-1 text-[15px] font-normal leading-[24px] text-[#56536A]">
                {item.description}
              </p>

              <div className="mt-[16px]">
                <RidePlatformArrowLink href={item.href}>{item.linkLabel}</RidePlatformArrowLink>
              </div>
            </article>
          ))}
        </div>
      </div>
    </AnimatedSection>
  );
}
