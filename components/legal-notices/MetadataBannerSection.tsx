import { AnimatedSection } from "@/components/shared";

export default function MetadataBannerSection() {
  return (
    <AnimatedSection>
      <div className="bg-[#F7F7F9] py-[16px]">
        <div className="mx-auto w-full max-w-[720px] px-4 sm:px-6 lg:px-[32px]">
          <p className="text-[15px] font-normal leading-[24px] text-[#83808F]">
            Entity: Zoiko Mobility Inc · Market: Global corporate site · Revision: not yet published
          </p>
        </div>
      </div>
    </AnimatedSection>
  );
}
