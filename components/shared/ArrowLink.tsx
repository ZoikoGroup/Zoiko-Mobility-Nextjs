import { ReactNode } from "react";
import Link from "next/link";
import clsx from "clsx";

type ArrowLinkProps = {
  href: string;
  children: ReactNode;
  /** "light" for light backgrounds, "dark" for dark (purple) backgrounds. */
  tone?: "light" | "dark";
  className?: string;
};

export default function ArrowLink({ href, children, tone = "light", className }: ArrowLinkProps) {
  return (
    <Link
      href={href}
      className={clsx(
        "group/link inline-flex w-fit items-center gap-1.5 text-sm font-semibold transition-colors",
        tone === "light" && "text-brand-orange-dark hover:text-brand-purple-dark",
        tone === "dark" && "text-brand-orange hover:text-white",
        className
      )}
    >
      {children}
      <span aria-hidden className="transition-transform duration-150 group-hover/link:translate-x-0.5">
        →
      </span>
    </Link>
  );
}
