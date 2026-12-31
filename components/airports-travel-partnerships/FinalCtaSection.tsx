import { AnimatedSection, SweepLink } from "@/components/shared";

export default function FinalCtaSection() {
  return (
    <AnimatedSection>
      <div className="py-16 lg:py-24" style={{ backgroundColor: "#15102A" }}>
        <div
          className="mx-auto flex w-full flex-col items-center px-4 text-center sm:px-6 lg:px-8"
          style={{ maxWidth: "1240px" }}
        >
          <h2 className="text-[28px] font-bold leading-[44.8px] text-white">
            Thinking about airport or travel coordination?
          </h2>

          <p
            className="pt-4 text-[17px] font-normal leading-[27.2px]"
            style={{ paddingTop: "16px", maxWidth: "580px", color: "rgba(255, 255, 255, 0.78)" }}
          >
            Partnership inquiries are not available through Become a Partner at present. Explore our partnership areas
            for more information.
          </p>

          <div className="pt-7" style={{ paddingTop: "28px" }}>
            <SweepLink
              href="/become-a-partner#partnership-areas"
              className="h-[52px] items-center justify-center rounded-[10px] border border-solid border-transparent bg-[#E8720C] px-7 text-[16px] font-semibold leading-[25.6px] text-white hover:border-[#E8720C]"
              fillClassName="bg-white"
              hoverTextClassName="group-hover/sweep:text-[#E8720C]"
            >
              Explore partnership areas
            </SweepLink>
          </div>
        </div>
      </div>
    </AnimatedSection>
  );
}
