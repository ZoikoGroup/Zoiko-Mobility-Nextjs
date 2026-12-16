import { AnimatedSection } from "@/components/shared";

export default function TrustSection() {
  return (
    <AnimatedSection>
      <div className="bg-footer-bg py-16 lg:py-24" style={{ backgroundColor: "#1F1839" }}>
        <div className="mx-auto w-full px-4 sm:px-6 lg:px-8" style={{ maxWidth: "1240px" }}>
          <h2
            className="text-[34px] font-bold leading-[40px] tracking-[-0.01em] text-white sm:text-[44px] sm:leading-[50.6px]"
            style={{ maxWidth: "520px" }}
          >
            Mobility depends on trust
          </h2>

          <p
            className="mt-4 text-[20px] font-normal leading-[33px]"
            style={{ maxWidth: "620px", color: "#C9C7D1" }}
          >
            Explore our approach to safety, privacy, security, accessibility and responsible technology.
          </p>
        </div>
      </div>
    </AnimatedSection>
  );
}
