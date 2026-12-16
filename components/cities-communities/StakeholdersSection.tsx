import Image from "next/image";
import { AnimatedSection, SweepLink } from "@/components/shared";

export default function StakeholdersSection() {
  return (
    <AnimatedSection className="bg-[#FFFFFF]">
      <div className="mx-auto grid w-full max-w-[1240px] grid-cols-1 items-center gap-[48px] px-4 py-16 sm:px-6 lg:grid-cols-2 lg:px-[32px] lg:py-[96px]">
        <div className="flex flex-col items-start gap-[16px]">
          <h2 className="max-w-[520px] text-[34px] font-bold leading-[40px] tracking-[-0.01em] text-[#1B1830] sm:text-[44px] sm:leading-[50.6px]">
            Work with local mobility
            <br className="hidden xl:inline" /> stakeholders
          </h2>

          <p className="max-w-[560px] pb-[8px] text-[20px] font-normal leading-[33px] text-[#56536A]">
            Cities, public authorities, transportation providers and
            <br className="hidden xl:inline" /> community stakeholders bring different knowledge and
            <br className="hidden xl:inline" /> responsibilities. Zoiko Mobility seeks appropriate
            <br className="hidden xl:inline" /> collaboration where the operating model and local
            <br className="hidden xl:inline" /> requirements support it.
          </p>

          <SweepLink
            href="/business-and-public-sector/cities-and-public-sector"
            className="w-fit items-center justify-center rounded-[10px] border border-[#3A2E68] bg-[#FFFFFF] px-[24px] pt-[8.5px] pb-[9.5px] text-[15px] font-semibold leading-[24px] text-[#3A2E68]"
            fillClassName="bg-[#3A2E68]"
            hoverTextClassName="group-hover/sweep:text-[#FFFFFF]"
          >
            Explore cities &amp; public-sector partnerships
          </SweepLink>
        </div>

        <div className="relative h-[280px] w-full overflow-hidden rounded-[24px] sm:h-[360px] lg:h-[423px]">
          <Image
            src="/images/cities-communities/local-mobility-stakeholders.webp"
            alt="Business professionals engaged in a conference meeting, discussing strategy and cooperation"
            fill
            sizes="(min-width: 1024px) 564px, 100vw"
            className="object-cover"
          />
        </div>
      </div>
    </AnimatedSection>
  );
}
