import Image from "next/image";
import Link from "next/link";

/** Inline orange text link with the downloaded Figma right-arrow SVG icon. */
export function BrandArrowLink({ href, children }: { href: string; children: string }) {
  return (
    <Link
      href={href}
      className="group/link inline-flex w-fit items-center gap-[6px] border-b border-transparent text-[15px] font-semibold leading-[24px] text-[#C1440C] transition-colors hover:text-[#1B1830]"
    >
      <span>{children}</span>
      <Image
        src="/images/our-brands/arrow-right.svg"
        alt=""
        width={16}
        height={16}
        aria-hidden="true"
        className="h-4 w-4 shrink-0 transition-transform duration-150 group-hover/link:translate-x-0.5"
      />
    </Link>
  );
}
