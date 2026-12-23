import { AnimatedSection } from "@/components/shared";

export default function ExploreSection() {
  return (
    <AnimatedSection className="bg-[#FFFFFF] py-16 lg:py-[96px]">
      <div className="mx-auto w-full max-w-[1240px] px-4 sm:px-6 lg:px-[32px]">
        <h2 className="max-w-[520px] text-[34px] font-bold leading-[40px] tracking-[-0.01em] text-[#1B1830] sm:text-[44px] sm:leading-[50.6px]">
          Explore working with Zoiko Mobility
        </h2>

        <p className="mt-[16px] max-w-[640px] text-[18px] font-normal leading-[30px] text-[#56536A]">
          There isn&apos;t a single application on this page. Choose the pathway that matches your organization for the
          destination that applies.
        </p>
      </div>
    </AnimatedSection>
  );
}
