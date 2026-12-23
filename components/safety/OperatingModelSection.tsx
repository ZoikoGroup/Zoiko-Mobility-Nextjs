import { AnimatedSection } from "@/components/shared";

const items = [
  { title: "Appropriate identity processes", description: "Design for the relevant service and jurisdiction." },
  { title: "Clear incident and support pathways", description: "Make assistance responsibilities clear." },
  { title: "Operational readiness", description: "Evaluate readiness before launch." },
  { title: "Evidence and accountability", description: "Review material claims and learn from evidence." },
];

export default function OperatingModelSection() {
  return (
    <AnimatedSection className="bg-[#FFFFFF] py-16 lg:py-[96px]">
      <div className="mx-auto w-full max-w-[1240px] px-4 sm:px-6 lg:px-[32px]">
        <h2 className="max-w-[640px] text-[32px] font-bold leading-[38px] tracking-[-0.01em] text-[#1B1830] sm:text-[40px] sm:leading-[46px]">
          Safety as part of the operating model
        </h2>

        <div className="mt-[32px] grid grid-cols-1 gap-[24px] md:grid-cols-2">
          {items.map((item) => (
            <article key={item.title} className="rounded-[16px] border border-[#E1E0E6] bg-[#FFFFFF] p-[24px]">
              <h3 className="text-[16px] font-semibold leading-[25.6px] text-[#1B1830]">{item.title}</h3>
              <p className="mt-[8px] text-[15px] font-normal leading-[24px] text-[#56536A]">{item.description}</p>
            </article>
          ))}
        </div>
      </div>
    </AnimatedSection>
  );
}
