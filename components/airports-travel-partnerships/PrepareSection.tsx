import Image from "next/image";
import { AnimatedSection } from "@/components/shared";

const items = [
  "Organization and primary coordination need",
  "General site or region involved",
  "Relevant operating constraints",
  "No flight numbers, passenger records or sensitive facility details",
];

export default function PrepareSection() {
  return (
    <AnimatedSection className="bg-white py-16 lg:py-24">
      <div
        className="mx-auto grid w-full grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:gap-12 lg:px-8"
        style={{ maxWidth: "1240px" }}
      >
        <div className="flex flex-col items-start">
          <h2
            className="text-[34px] font-bold leading-[40px] tracking-[-0.01em] sm:text-[44px] sm:leading-[50.6px]"
            style={{ maxWidth: "520px", color: "#1B1830" }}
          >
            Prepare for an airport or travel conversation.
          </h2>

          <p
            className="pt-4 text-[20px] font-normal leading-[33px]"
            style={{ paddingTop: "16px", maxWidth: "560px", color: "#56536A" }}
          >
            Before discussing potential coordination, consider the organization, the general site or region involved and
            relevant operating constraints. Do not share flight numbers, passenger records or other sensitive facility
            information in an initial conversation.
          </p>

          <ul
            className="flex w-full list-none flex-col gap-1.5 pt-6 pl-5"
            style={{ paddingTop: "24px", paddingLeft: "20px", rowGap: "6px" }}
          >
            {items.map((item) => (
              <li
                key={item}
                className="pl-1 text-[15px] font-normal leading-[25.5px]"
                style={{ paddingLeft: "4px", color: "#56536A" }}
              >
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="relative h-[280px] w-full overflow-hidden rounded-[24px] sm:h-[360px] lg:h-[423px]">
          <Image
            src="/images/airports-travel-partnerships/prepare-conversation.webp"
            alt="Three colleagues reviewing a plan together on a tablet"
            fill
            sizes="(min-width: 1024px) 564px, 100vw"
            className="object-cover"
          />
        </div>
      </div>
    </AnimatedSection>
  );
}
