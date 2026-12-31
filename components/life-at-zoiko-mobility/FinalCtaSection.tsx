import { AnimatedSection, SweepLink } from "@/components/shared";

export default function FinalCtaSection() {
  return (
    <AnimatedSection className="bg-white py-16 lg:py-24">
      <div
        className="mx-auto flex w-full flex-col items-center px-4 text-center sm:px-6 lg:px-8"
        style={{ maxWidth: "640px" }}
      >
        <h2
          className="text-[24px] font-bold leading-[27.6px] tracking-[-0.01em]"
          style={{ fontSize: "24px", lineHeight: "27.6px", color: "#1B1830" }}
        >
          Ready to look further?
        </h2>

        <div className="pt-6" style={{ paddingTop: "24px" }}>
          <SweepLink
            href="/careers"
            className="h-[52px] items-center justify-center rounded-[10px] border border-solid border-transparent bg-[#E8720C] px-7 py-3 text-[16px] font-semibold leading-[25.6px] text-white hover:border-[#E8720C]"
            fillClassName="bg-white"
            hoverTextClassName="group-hover/sweep:text-[#E8720C]"
          >
            Explore careers
          </SweepLink>
        </div>
      </div>
    </AnimatedSection>
  );
}
