import { AnimatedSection } from "@/components/shared";

export default function TrustSection() {
  return (
    <AnimatedSection>
      <div className="bg-[#1F1839] py-16 lg:py-[96px]">
        <div className="mx-auto w-full max-w-[1240px] px-4 sm:px-6 lg:px-[32px]">
          <h2 className="max-w-[520px] text-[34px] font-bold leading-[40px] tracking-[-0.01em] text-[#FFFFFF] sm:text-[44px] sm:leading-[50.6px]">
            Mobility depends on trust
          </h2>

          <p className="mt-4 max-w-[620px] text-[20px] font-normal leading-[33px] text-[#C9C7D1]">
            Explore our approach to safety, privacy, security, accessibility and responsible technology.
          </p>
        </div>
      </div>
    </AnimatedSection>
  );
}
