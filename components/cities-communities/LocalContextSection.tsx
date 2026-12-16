import Image from "next/image";
import { AnimatedSection } from "@/components/shared";

const cards = [
  {
    title: "Local operating requirements",
    descriptionLines: [
      "Mobility must respond to applicable local",
      "rules, service conditions and responsibilities.",
    ],
    image: "/images/cities-communities/local-operating-requirements.webp",
    alt: "Low-angle view of a modern city hall facade under cloudy skies",
  },
  {
    title: "Existing transportation capacity",
    descriptionLines: [
      "Drivers, fleets and providers are participants",
      "in the wider transportation ecosystem.",
    ],
    image: "/images/cities-communities/existing-transportation-capacity.webp",
    alt: "Public transport bus picking up commuters at a modern urban terminal",
  },
  {
    title: "Market-specific coordination",
    descriptionLines: [
      "Technology should accommodate local needs",
      "instead of assuming a single operating model",
      "everywhere.",
    ],
    image: "/images/cities-communities/market-specific-coordination.webp",
    alt: "High-altitude aerial photo showing a dense urban cityscape with roads and green parks",
  },
];

export default function LocalContextSection() {
  return (
    <AnimatedSection className="bg-[#F7F7F9] py-16 lg:py-[96px]">
      <div className="mx-auto flex w-full max-w-[1240px] flex-col gap-[32px] px-4 sm:px-6 lg:px-[32px]">
        <h2 className="max-w-[640px] text-[32px] font-bold leading-[38px] tracking-[-0.01em] text-[#1B1830] sm:text-[40px] sm:leading-[46px]">
          Local context shapes mobility
        </h2>

        <div className="grid grid-cols-1 gap-[24px] md:grid-cols-3">
          {cards.map((card) => (
            <article
              key={card.title}
              className="flex flex-col gap-[8px] overflow-hidden rounded-[16px] border border-[#E1E0E6] bg-[#FFFFFF] pb-[24px]"
            >
              <div className="relative h-[210.38px] w-full overflow-hidden rounded-t-[16px]">
                <Image
                  src={card.image}
                  alt={card.alt}
                  fill
                  sizes="(min-width: 768px) 374px, 100vw"
                  className="object-cover"
                />
              </div>

              <div className="flex flex-col gap-[8px] px-[24px]">
                <h4 className="pt-[10.99px] pb-[0.8px] text-[18px] font-semibold leading-[28.8px] text-[#1B1830]">
                  {card.title}
                </h4>
                <p className="text-[15px] font-normal leading-[24px] text-[#56536A]">
                  {card.descriptionLines.map((line, idx) => (
                    <span key={line}>
                      {line}
                      {idx < card.descriptionLines.length - 1 && <br className="hidden xl:inline" />}
                      {idx < card.descriptionLines.length - 1 && " "}
                    </span>
                  ))}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </AnimatedSection>
  );
}
