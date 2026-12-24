import Link from "next/link";
import { AnimatedSection } from "@/components/shared";

const policies = [
  {
    title: "Privacy Notice",
    linkLabel: "Privacy Notice",
    href: "/privacy",
  },
  {
    title: "Cookies",
    linkLabel: "Cookies",
    href: "/legal/cookies",
  },
  {
    title: "Terms of Use",
    linkLabel: "Terms of Use",
    href: "/legal/terms-of-use",
  },
  {
    title: "Security",
    linkLabel: "Explore Security",
    href: "/legal/security",
  },
];

export default function RelatedPoliciesSection() {
  return (
    <AnimatedSection>
      <div className="bg-[#F7F7F9] py-16 lg:py-[96px]">
        <div className="mx-auto w-full max-w-[1240px] px-4 sm:px-6 lg:px-[32px]">
          <h2 className="text-[24px] font-bold leading-[27.6px] tracking-[-0.01em] text-[#1B1830]">
            Related policies
          </h2>

          <div className="mt-[24px] grid grid-cols-1 gap-[24px] sm:grid-cols-2 lg:grid-cols-4 lg:gap-[32px]">
            {policies.map((policy) => (
              <article
                key={policy.title}
                className="flex flex-col rounded-[16px] border border-[#E1E0E6] bg-[#FFFFFF] p-[24px]"
              >
                <h3 className="text-[16px] font-bold leading-[25.6px] text-[#1B1830]">{policy.title}</h3>

                <div className="mt-[10px]">
                  <Link
                    href={policy.href}
                    className="group/link inline-flex w-fit items-center gap-[6px] text-[15px] font-semibold leading-[24px] text-[#C1440C] transition-colors hover:text-[#1B1830]"
                  >
                    <span>{policy.linkLabel}</span>
                    <span
                      aria-hidden="true"
                      className="transition-transform duration-150 group-hover/link:translate-x-0.5"
                    >
                      →
                    </span>
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </AnimatedSection>
  );
}
