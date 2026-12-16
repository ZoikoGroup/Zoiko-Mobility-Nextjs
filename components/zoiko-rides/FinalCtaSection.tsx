import { AnimatedSection } from "@/components/shared";

export default function FinalCtaSection() {
  return (
    <AnimatedSection>
      <div className="bg-footer-bg py-16 lg:py-20" style={{ backgroundColor: "#1F1839" }}>
        <div
          className="mx-auto flex w-full flex-col items-center px-4 text-center sm:px-8"
          style={{ maxWidth: "640px" }}
        >
          <h2
            className="text-[34px] font-bold leading-[40px] tracking-[-0.01em] text-white sm:text-[44px] sm:leading-[50.6px]"
            style={{ maxWidth: "576px" }}
          >
            Explore the rider-facing experience
          </h2>
          <p
            className="mt-4 text-[20px] font-normal leading-[33px] text-[#C9C7D1]"
            style={{ maxWidth: "576px", color: "#C9C7D1" }}
          >
            Continue to Zoiko Rides for current service information and available next steps. Current service
            information is not available here.
          </p>
        </div>
      </div>
    </AnimatedSection>
  );
}
