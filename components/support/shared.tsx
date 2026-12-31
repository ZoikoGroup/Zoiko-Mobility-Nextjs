import Image from "next/image";
import Link from "next/link";
import { AnimatedSection } from "@/components/shared";

export type SupportLink = { label: string; href: string };

export type SupportCardItem = {
  title: string;
  description?: string;
  /** Muted line shown under the description. */
  note?: string;
  links: SupportLink[];
};

/** Inline text link followed by the arrow used across the support page. */
export function SupportArrowLink({ href, label }: SupportLink) {
  return (
    <Link href={href} className="inline-flex w-fit items-center gap-[3px] text-[15px] font-semibold leading-[24px] text-[#C1440C]">
      <span>{label}</span>
      <Image
        src="/images/partnerships/arrow-right.svg"
        alt=""
        width={16}
        height={16}
        aria-hidden="true"
        className="h-4 w-4 shrink-0"
      />
    </Link>
  );
}

/** Full-width section band with alternating white / grey background. */
export function Band({
  tone = "white",
  className = "",
  children,
}: {
  tone?: "white" | "grey";
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <AnimatedSection>
      <div className={`${tone === "grey" ? "bg-[#F7F7F9]" : "bg-[#FFFFFF]"} py-16 lg:py-[96px] ${className}`}>
        <div className="mx-auto w-full max-w-[1240px] px-4 sm:px-6 lg:px-[32px]">{children}</div>
      </div>
    </AnimatedSection>
  );
}

export const headingClass = "text-[24px] font-bold leading-[28.8px] tracking-[-0.01em] text-[#1B1830]";

const gridClasses = {
  2: "gap-[24px] md:grid-cols-2 lg:gap-[32px]",
  3: "gap-[24px] md:grid-cols-3",
  4: "gap-[24px] sm:grid-cols-2 lg:grid-cols-4 lg:gap-[32px]",
};

/** Titled grid of support route cards. */
export function SupportCards({
  title,
  items,
  columns,
}: {
  title: string;
  items: SupportCardItem[];
  columns: 2 | 3 | 4;
}) {
  return (
    <>
      <h2 className={headingClass}>{title}</h2>
      <div className={`mt-[24px] grid grid-cols-1 ${gridClasses[columns]}`}>
        {items.map((item) => (
          <article key={item.title} className="rounded-[16px] border border-[#E1E0E6] bg-[#FFFFFF] p-[24px]">
            <h3
              className={`${columns === 4 ? "text-[16px] leading-[25.6px]" : "text-[17px] leading-[27.2px]"} font-semibold text-[#1B1830]`}
            >
              {item.title}
            </h3>
            {item.description && (
              <p className="mt-[8px] max-w-[510px] text-[15px] font-normal leading-[24px] text-[#56536A]">{item.description}</p>
            )}
            {item.note && (
              <p className="mt-[12px] text-[15px] font-normal leading-[24px] text-[#8A8799]">{item.note}</p>
            )}
            <div className={`${item.note ? "mt-[8px]" : "mt-[10px]"} flex flex-col gap-[7px]`}>
              {item.links.map((link) => (
                <SupportArrowLink key={link.href} {...link} />
              ))}
            </div>
          </article>
        ))}
      </div>
    </>
  );
}
