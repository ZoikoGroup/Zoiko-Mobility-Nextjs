import { AnimatedSection } from "@/components/shared";

export default function CandidateGuidanceSection() {
  return (
    <AnimatedSection className="bg-white py-16 lg:py-24">
      <div className="mx-auto w-full px-4 sm:px-6 lg:px-8" style={{ maxWidth: "720px" }}>
        <h2
          className="text-[24px] font-bold leading-[27.6px] tracking-[-0.01em]"
          style={{ fontSize: "24px", lineHeight: "27.6px", color: "#1B1830" }}
        >
          Candidate guidance
        </h2>

        <p
          className="pt-4 text-[17px] font-normal leading-[28.05px]"
          style={{ paddingTop: "16px", maxWidth: "656px", color: "#56536A" }}
        >
          For current opportunities, use the official careers channel. Corporate careers are separate from
          operating-brand participation.
        </p>

        <p
          className="pt-3 text-[17px] font-normal leading-[28.05px]"
          style={{ paddingTop: "12px", maxWidth: "656px", color: "#56536A" }}
        >
          For recruitment-related accessibility requests, use the verified recruitment channel where available. Do not
          include sensitive personal information in a general inquiry — a dedicated accessibility-related recruitment
          channel is not currently published on this page.
        </p>
      </div>
    </AnimatedSection>
  );
}
