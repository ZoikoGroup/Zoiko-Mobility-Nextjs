import Image from "next/image";
import Link from "next/link";

export const container = "mx-auto w-full max-w-[1240px] px-4 sm:px-6 lg:px-[32px]";

export const headingClass =
  "max-w-[560px] text-[34px] font-bold leading-[40px] tracking-[-0.01em] text-[#1B1830] sm:text-[44px] sm:leading-[50.6px]";

export const leadClass = "mt-[16px] max-w-[640px] text-[18px] font-normal leading-[30px] text-[#56536A]";

export const cardClass = "rounded-[16px] border border-[#E1E0E6] bg-[#FFFFFF] p-[24px]";

export const cardTitleClass = "text-[16px] font-semibold leading-[25.6px] text-[#1B1830]";

export const cardTextClass = "mt-[8px] text-[14px] font-normal leading-[22.4px] text-[#56536A]";

export const sectionPadding = "py-16 lg:py-[96px]";

/** Inline text link with the Figma right-arrow SVG icon. */
export function ResponsibleTechArrowLink({ href, children }: { href: string; children: string }) {
  return (
    <Link
      href={href}
      className="inline-flex w-fit items-center gap-[6px] text-[15px] font-semibold leading-[24px] text-[#C1440C]"
    >
      <span>{children}</span>
      <Image
        src="/images/responsible-technology/arrow-right.svg"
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

/** Grid of bordered cards with optional arrow link, used by several sections. */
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
              <ResponsibleTechArrowLink href={item.href}>{item.linkLabel}</ResponsibleTechArrowLink>
            </div>
          )}
        </article>
      ))}
    </div>
  );
}
