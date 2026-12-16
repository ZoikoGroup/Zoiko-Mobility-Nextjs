import Image from "next/image";
import Link from "next/link";

/** Inline text link with the downloaded Figma right-arrow SVG icon. */
export function RidePlatformArrowLink({
  href,
  tone = "orange",
  children,
}: {
  href: string;
  tone?: "orange" | "light";
  children: string;
}) {
  const isLight = tone === "light";
  return (
    <Link
      href={href}
      className={`group/link inline-flex w-fit items-center gap-[6px] border-b border-transparent text-[15px] font-semibold leading-[24px] transition-colors ${
        isLight ? "text-[#F3A052] hover:text-[#FFFFFF]" : "text-[#C1440C] hover:text-[#1B1830]"
      }`}
    >
      <span>{children}</span>
      <Image
        src={isLight ? "/images/ride-platforms/arrow-right-light.svg" : "/images/ride-platforms/arrow-right.svg"}
        alt=""
        width={16}
        height={16}
        aria-hidden="true"
        className="h-4 w-4 shrink-0 transition-transform duration-150 group-hover/link:translate-x-0.5"
      />
    </Link>
  );
}
