import { AnimatedSection } from "@/components/shared";

export default function InterestTodaySection() {
  return (
    <AnimatedSection>
      <div className="bg-[#F7F7F9] py-16 lg:py-24" style={{ backgroundColor: "#F7F7F9" }}>
        <div className="mx-auto w-full px-4 sm:px-6 lg:px-8" style={{ maxWidth: "1240px" }}>
          <h2
            className="text-[34px] font-bold leading-[40px] tracking-[-0.01em] sm:text-[44px] sm:leading-[50.6px]"
            style={{ maxWidth: "620px", color: "#1B1830" }}
          >
            Interest registration today
          </h2>

          <p
            className="pt-4 text-[20px] font-normal leading-[33px]"
            style={{ paddingTop: "16px", maxWidth: "700px", color: "#56536A" }}
          >
            Interest registration is not available for this scope at present. Explore the verified partnership
            information on this site.
          </p>

          <p
            className="pt-4 text-[17px] font-normal leading-[27.2px]"
            style={{ paddingTop: "16px", maxWidth: "700px", color: "#1B1830" }}
          >
            If an approved interest program becomes available, this page will explain how to share your organization and
            proposed collaboration. Registering interest would not confirm eligibility, onboarding or acceptance into a
            partnership program.
          </p>
        </div>
      </div>
    </AnimatedSection>
  );
}
