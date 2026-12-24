import { AnimatedSection } from "@/components/shared";

const locations = [
  {
    title: "Headquarters",
    lines: ["Zoiko Mobility Inc", "1401 21st Street, Suite R", "Sacramento, CA 95811", "United States"],
  },
  {
    title: "European headquarters",
    lines: [
      "Zoiko Mobility Inc",
      "167-169 Great Portland Street, 5th Floor",
      "London W1W 5PF",
      "United Kingdom",
    ],
  },
];

export default function CorporateLocationsSection() {
  return (
    <AnimatedSection className="bg-[#FFFFFF] py-16 lg:py-[96px]">
      <div className="mx-auto w-full max-w-[1240px] px-4 sm:px-6 lg:px-[32px]">
        <h2 className="text-[24px] font-bold leading-[27.6px] tracking-[-0.01em] text-[#1B1830]">
          Corporate locations
        </h2>

        <p className="mt-[12px] max-w-[640px] text-[17px] font-normal leading-[27.2px] text-[#83808F]">
          These are corporate office locations. They do not indicate service availability or walk-in support.
        </p>

        <div className="mt-[24px] grid max-w-[760px] grid-cols-1 gap-[32px] sm:grid-cols-2">
          {locations.map((loc) => (
            <div key={loc.title} className="flex flex-col">
              <h3 className="text-[16px] font-bold leading-[25.6px] text-[#1B1830]">{loc.title}</h3>

              <address className="mt-[8px] text-[17px] font-normal not-italic leading-[27.2px] text-[#56536A]">
                {loc.lines.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </address>
            </div>
          ))}
        </div>
      </div>
    </AnimatedSection>
  );
}
