import Image from "next/image";
import { AnimatedSection } from "@/components/shared";

const routes = [
  {
    icon: "/images/safety/icon-zoiko-rides-concern.svg",
    title: "Zoiko Rides concern",
    description:
      "We do not have a verified Zoiko Rides assistance link on this page. Use official contact information provided by the relevant service.",
  },
  {
    icon: "/images/safety/icon-driverxtra-concern.svg",
    title: "DriverXtra concern",
    description:
      "We do not have a verified DriverXtra assistance link on this page. Use official contact information provided by the relevant service.",
  },
  {
    icon: "/images/safety/icon-corporate-question.svg",
    title: "Corporate question",
    description:
      "This page does not accept incident reports. For a corporate question outside a specific trip or service, no verified contact route is available on this page.",
  },
];

export default function FindHelpSection() {
  return (
    <AnimatedSection className="bg-[#FFFFFF]">
      <div
        id="find-the-right-help"
        className="mx-auto w-full max-w-[1240px] scroll-mt-24 px-4 pb-16 sm:px-6 lg:px-[32px] lg:pb-[64px]"
      >
        <hr className="h-px w-full border-0 bg-[#E1E0E6]" />

        <h2 className="mt-[56px] max-w-[560px] text-[32px] font-bold leading-[38px] tracking-[-0.01em] text-[#1B1830] sm:text-[40px] sm:leading-[46px]">
          Find the right help
        </h2>

        <p className="mt-[16px] max-w-[640px] text-[18px] font-normal leading-[30px] text-[#56536A]">
          If your concern relates to a Zoiko Rides or DriverXtra service, use the relevant brand&apos;s official
          assistance channel when available. Choose a route below.
        </p>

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

              <p className="mt-[8px] text-[15px] font-normal leading-[24px] text-[#56536A]">{item.description}</p>
            </article>
          ))}
        </div>
      </div>
    </AnimatedSection>
  );
}
