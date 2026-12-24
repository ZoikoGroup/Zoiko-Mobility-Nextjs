import { AnimatedSection } from "@/components/shared";

export default function RelationshipSection() {
  return (
    <AnimatedSection>
      <div id="relationship" className="scroll-mt-20 bg-[#F7F7F9] py-16 lg:py-[96px]">
        <div className="mx-auto w-full max-w-[760px] px-4 sm:px-6 lg:px-[32px]">
          <h2 className="text-[24px] font-bold leading-[27.6px] tracking-[-0.01em] text-[#1B1830]">
            About this relationship
          </h2>

          <p className="mt-[16px] text-[17px] font-normal leading-[28.05px] text-[#56536A]">
            This page does not represent Zoiko Group&apos;s own website, and does not state an ownership percentage,
            corporate registration number, investment history or any other legal or financial detail beyond the
            relationship described above.
          </p>

          <p className="mt-[16px] text-[17px] font-normal leading-[28.05px] text-[#56536A]">
            A verified, approved link to the official Zoiko Group website is not available at this time. If one becomes
            available, it will be published here and in the site footer with a visible external-link indicator.
          </p>
        </div>
      </div>
    </AnimatedSection>
  );
}
