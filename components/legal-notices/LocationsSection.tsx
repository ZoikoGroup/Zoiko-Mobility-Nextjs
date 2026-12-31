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

export default function LocationsSection() {
  return (
    <AnimatedSection>
      <div className="bg-[#F7F7F9] py-16 lg:py-[96px]">
        <div className="mx-auto w-full max-w-[1240px] px-4 sm:px-6 lg:px-[32px]">
          <h2 className="text-[24px] font-bold leading-[27.6px] tracking-[-0.01em] text-[#1B1830]">Locations</h2>

          <div className="mt-[24px] grid grid-cols-1 gap-[32px] md:grid-cols-2">
            {locations.map((loc) => (
              <article key={loc.title} className="rounded-[16px] border border-[#E1E0E6] bg-[#FFFFFF] p-[24px]">
                <h3 className="text-[17px] font-bold leading-[27.2px] text-[#1B1830]">{loc.title}</h3>

                <address className="mt-[8px] text-[17px] font-normal not-italic leading-[28.05px] text-[#56536A]">
                  {loc.lines.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </address>
              </article>
            ))}
          </div>
        </div>
      </div>
    </AnimatedSection>
  );
}
