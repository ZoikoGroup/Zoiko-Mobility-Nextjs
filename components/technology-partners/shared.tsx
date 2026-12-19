import Image from "next/image";
import Link from "next/link";
import { AnimatedSection } from "@/components/shared";

export const container = "mx-auto w-full max-w-[1240px] px-4 sm:px-6 lg:px-[32px]";

export const headingClass =
  "max-w-[560px] text-[34px] font-bold leading-[40px] tracking-[-0.01em] text-[#1B1830] sm:text-[44px] sm:leading-[50.6px]";

export const leadClass = "mt-[16px] max-w-[640px] text-[18px] font-normal leading-[30px] text-[#56536A]";

export const noteClass = "max-w-[640px] text-[13px] font-normal leading-[20.8px] text-[#8A8799]";

export const cardClass = "rounded-[16px] border border-[#E1E0E6] bg-[#FFFFFF] p-[24px]";

export const cardTitleClass = "text-[16px] font-semibold leading-[25.6px] text-[#1B1830]";

export const cardTextClass = "mt-[8px] text-[14px] font-normal leading-[22.4px] text-[#56536A]";

/** Inline text link with the Figma right-arrow SVG icon. */
export function TechPartnersArrowLink({ href, children }: { href: string; children: string }) {
  return (
    <Link
      href={href}
      className="inline-flex w-fit items-center gap-[6px] text-[15px] font-semibold leading-[24px] text-[#C1440C]"
    >
      <span>{children}</span>
      <Image
        src="/images/technology-partners/arrow-right.svg"
        alt=""
        width={16}
        height={16}
        aria-hidden="true"
        className="h-4 w-4 shrink-0"
      />
    </Link>
  );
}

export type LinkCard = { title: string; description: string; linkLabel?: string; href?: string };

/** Grid of bordered cards with optional arrow link. */
export function CardGrid({ items, columns = 3 }: { items: LinkCard[]; columns?: 2 | 3 }) {
  return (
    <div
      className={`mt-[32px] grid grid-cols-1 gap-[24px] ${columns === 2 ? "md:grid-cols-2" : "md:grid-cols-3"}`}
    >
      {items.map((item) => (
        <article key={item.title} className={cardClass}>
          <h3 className={cardTitleClass}>{item.title}</h3>
          <p className={cardTextClass}>{item.description}</p>
          {item.href && item.linkLabel && (
            <div className="mt-[12px]">
              <TechPartnersArrowLink href={item.href}>{item.linkLabel}</TechPartnersArrowLink>
            </div>
          )}
        </article>
      ))}
    </div>
  );
}

/** Full-width section band with alternating white / grey background. */
export function Band({
  tone = "white",
  id,
  children,
}: {
  tone?: "white" | "grey";
  id?: string;
  children: React.ReactNode;
}) {
  return (
    <AnimatedSection>
      <div
        id={id}
        className={`${tone === "grey" ? "bg-[#F7F7F9]" : "bg-[#FFFFFF]"} scroll-mt-24 py-16 lg:py-[96px]`}
      >
        <div className={container}>{children}</div>
      </div>
    </AnimatedSection>
  );
}
