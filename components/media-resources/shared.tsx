import Image from "next/image";
import Link from "next/link";
import { AnimatedSection } from "@/components/shared";

export const container = "mx-auto w-full max-w-[1240px] px-4 sm:px-6 lg:px-[32px]";

export const headingClass =
  "text-[34px] font-bold leading-[40px] tracking-[-0.01em] text-[#1B1830] sm:text-[44px] sm:leading-[50.6px]";

export const leadClass =
  "mt-[16px] max-w-[652px] text-[18px] font-normal leading-[30px] text-[#56536A] sm:text-[20px] sm:leading-[33px]";

/** Inline text link with the Figma right-arrow SVG icon. */
export function MediaArrowLink({ href, children }: { href: string; children: string }) {
  return (
    <Link
      href={href}
      className="inline-flex w-fit items-center gap-[6px] text-[15px] font-semibold leading-[24px] text-[#C1440C]"
    >
      <span>{children}</span>
      <Image
        src="/images/media-resources/arrow-right.svg"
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
  className = "pb-[48px]",
  children,
}: {
  tone?: "white" | "grey";
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <AnimatedSection>
      <div className={`${tone === "grey" ? "bg-[#F7F7F9]" : "bg-[#FFFFFF]"} pt-[48px] ${className}`}>
        <div className={container}>{children}</div>
      </div>
    </AnimatedSection>
  );
}

export type ResourceCard = {
  title: string;
  description: string;
  linkLabel: string;
  href: string;
};

/** Titled row of newsroom link cards, shared by the Media Resources and Insights pages. */
export function ResourceCards({ title, items }: { title: string; items: ResourceCard[] }) {
  return (
    <>
      <h2 className="text-[20px] font-semibold leading-[32px] text-[#1B1830]">{title}</h2>
      <div className="mt-[28px] grid grid-cols-1 gap-[24px] md:grid-cols-3">
        {items.map((item) => (
          <article key={item.title} className="rounded-[16px] border border-[#E1E0E6] bg-[#FFFFFF] p-[24px]">
            <h3 className="text-[18px] font-semibold leading-[28.8px] text-[#1B1830]">{item.title}</h3>
            <p className="mt-[8px] text-[15px] font-normal leading-[24px] text-[#56536A]">{item.description}</p>
            <div className="mt-[16px] flex">
              <MediaArrowLink href={item.href}>{item.linkLabel}</MediaArrowLink>
            </div>
          </article>
        ))}
      </div>
    </>
  );
}
