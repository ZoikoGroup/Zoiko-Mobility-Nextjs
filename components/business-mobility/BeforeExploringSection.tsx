import { AnimatedSection } from "@/components/shared";

const items = [
  "Organization type and mobility purpose",
  "Markets and intended locations",
  "Approximate service need, without personal trip details",
  "Accessibility considerations",
  "Procurement and payment requirements",
  "Data and support responsibilities",
];

export default function BeforeExploringSection() {
  return (
    <AnimatedSection className="bg-[#FFFFFF] py-16 lg:py-[96px]">
      <div className="mx-auto w-full max-w-[1240px] px-4 sm:px-6 lg:px-[32px]">
        <h2 className="max-w-[480px] text-[34px] font-bold leading-[40px] tracking-[-0.01em] text-[#1B1830] sm:text-[44px] sm:leading-[50.6px]">
          Before exploring an arrangement
        </h2>

        <ul className="mt-[32px] flex flex-col gap-[10px] pl-[24px]">
          {items.map((item) => (
            <li key={item} className="text-[15px] font-normal leading-[24px] text-[#56536A]">
              {item}
            </li>
          ))}
        </ul>
      </div>
    </AnimatedSection>
  );
}
