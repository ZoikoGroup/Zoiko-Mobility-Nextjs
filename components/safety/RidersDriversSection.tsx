import { AnimatedSection } from "@/components/shared";
import { SafetyArrowLink } from "./shared";

const audiences = [
  {
    title: "Riders",
    description: "Riders should be able to understand the service and where to seek help when something goes wrong.",
    linkLabel: "Explore Zoiko Rides",
    href: "/zoiko-rides",
  },
  {
    title: "Drivers",
    description: "Drivers are professional participants whose safety, time and operating realities matter.",
    linkLabel: "Explore DriverXtra",
    href: "/driverxtra",
  },
];

export default function RidersDriversSection() {
  return (
    <AnimatedSection>
      <div className="bg-[#F7F7F9] py-16 lg:py-[96px]">
        <div className="mx-auto w-full max-w-[1240px] px-4 sm:px-6 lg:px-[32px]">
          <h2 className="max-w-[640px] text-[32px] font-bold leading-[38px] tracking-[-0.01em] text-[#1B1830] sm:text-[40px] sm:leading-[46px]">
            Safety matters to riders and drivers
          </h2>

          <div className="mt-[32px] grid grid-cols-1 gap-[24px] md:grid-cols-2">
            {audiences.map((item) => (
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
      </div>
    </AnimatedSection>
  );
}
