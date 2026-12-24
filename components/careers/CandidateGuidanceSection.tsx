import { AnimatedSection } from "@/components/shared";

export default function CandidateGuidanceSection() {
  return (
    <AnimatedSection>
      <div className="bg-[#F7F7F9] py-16 lg:py-24" style={{ backgroundColor: "#F7F7F9" }}>
        <div className="mx-auto w-full px-4 sm:px-6 lg:px-8" style={{ maxWidth: "760px" }}>
          <h2
            className="text-[24px] font-bold leading-[27.6px] tracking-[-0.01em]"
            style={{ fontSize: "24px", lineHeight: "27.6px", color: "#1B1830" }}
          >
            Candidate guidance
          </h2>

          <p
            className="pt-4 text-[17px] font-normal leading-[28.05px]"
            style={{ paddingTop: "16px", maxWidth: "696px", color: "#56536A" }}
          >
            This site does not collect CVs, resumes or other application documents, and does not have a verified
            accommodation channel published at this time. When current roles are available, each will link to its own
            official application destination.
          </p>
        </div>
      </div>
    </AnimatedSection>
  );
}
