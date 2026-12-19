import Image from "next/image";
import Link from "next/link";
import { AnimatedSection } from "@/components/shared";

export const container = "mx-auto w-full max-w-[1240px] px-4 sm:px-6 lg:px-[32px]";

/** Section headings on this page are smaller than on other pages (per Figma). */
export const headingClass = "text-[22px] font-semibold leading-[30px] text-[#1B1830]";

export const bodyClass = "max-w-[640px] text-[15px] font-normal leading-[24px] text-[#56536A]";

/** Inline text link with the Figma right-arrow SVG icon. */
export function EnquiryArrowLink({ href, children }: { href: string; children: string }) {
  return (
    <Link
      href={href}
      className="inline-flex w-fit items-center gap-[6px] text-[15px] font-semibold leading-[24px] text-[#C1440C]"
    >
      <span>{children}</span>
      <Image
        src="/images/partner-enquiries/arrow-right.svg"
        alt=""
        width={16}
        height={16}
        aria-hidden="true"
        className="h-4 w-4 shrink-0"
      />
    </Link>
  );
}

export type LinkCard = {
  title: string;
  description: string;
  links?: { label: string; href: string }[];
};

/** Grid of bordered cards, each with zero or more arrow links. */
export function CardGrid({ items }: { items: LinkCard[] }) {
  return (
    <div className="mt-[24px] grid grid-cols-1 gap-[24px] md:grid-cols-3">
      {items.map((item) => (
        <article key={item.title} className="rounded-[16px] border border-[#E1E0E6] bg-[#FFFFFF] p-[24px]">
          <h3 className="text-[17px] font-semibold leading-[27px] text-[#1B1830]">{item.title}</h3>
          <p className="mt-[8px] text-[14px] font-normal leading-[22.4px] text-[#56536A]">{item.description}</p>
          {item.links && (
            <div className="mt-[12px] flex flex-col gap-[8px]">
              {item.links.map((link) => (
                <EnquiryArrowLink key={link.href} href={link.href}>
                  {link.label}
                </EnquiryArrowLink>
              ))}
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
