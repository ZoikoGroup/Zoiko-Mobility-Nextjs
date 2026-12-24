import { AnimatedSection } from "@/components/shared";

export default function ResponsibleDisclosureSection() {
  return (
    <AnimatedSection>
      <div className="bg-[#F7F7F9] py-16 lg:py-[96px]">
        <div className="mx-auto w-full max-w-[720px] px-4 sm:px-6 lg:px-[32px]">
          <h2 className="text-[24px] font-bold leading-[27.6px] tracking-[-0.01em] text-[#1B1830]">
            Responsible disclosure
          </h2>

          <p className="mt-[16px] text-[17px] font-normal leading-[28.05px] text-[#56536A]">
            Security concerns about technology should reach the organization authorized to review them.
          </p>

          <p className="mt-[12px] text-[17px] font-normal leading-[28.05px] text-[#56536A]">
            A verified responsible-disclosure channel is not listed on this page. Do not send sensitive technical
            information through general contact channels.
          </p>
        </div>
      </div>
    </AnimatedSection>
  );
}
