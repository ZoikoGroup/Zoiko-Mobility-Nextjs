import Image from "next/image";
import Link from "next/link";
import { Band, DiscussButton } from "@/components/partnerships/shared";

export const headingClass = "text-[24px] font-bold leading-[28.8px] tracking-[-0.01em] text-[#1B1830]";

/** Grey band with a heading and a narrow column of paragraphs. */
export function TextSection({ title, paragraphs }: { title: string; paragraphs: string[] }) {
  return (
    <Band tone="grey">
      <div className="mx-auto max-w-[696px]">
        <h2 className={headingClass}>{title}</h2>
        <div className="mt-[16px] flex flex-col gap-[17px] text-[17px] font-normal leading-[28px] text-[#56536A]">
          {paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </div>
    </Band>
  );
}

export type LearnMoreItem = { title: string; description: string; linkLabel: string; href: string };

/** "Learn more" row of link cards. */
export function LearnMoreSection({ items }: { items: LearnMoreItem[] }) {
  return (
    <Band>
      <h2 className={headingClass}>Learn more</h2>
      <div className="mt-[24px] grid grid-cols-1 gap-[24px] md:grid-cols-3">
        {items.map((item) => (
          <article key={item.title} className="rounded-[16px] border border-[#E9E8EC] bg-[#FFFFFF] p-[24px]">
            <h3 className="text-[17px] font-bold leading-[27.2px] text-[#1B1830]">{item.title}</h3>
            <p className="mt-[8px] text-[15px] font-normal leading-[24px] text-[#56536A]">{item.description}</p>
            <Link
              href={item.href}
              className="mt-[12px] flex w-fit items-center gap-[4px] text-[15px] font-semibold leading-[24px] text-[#C1440C]"
            >
              <span>{item.linkLabel}</span>
              <Image
                src="/images/partnerships/arrow-right.svg"
                alt=""
                width={16}
                height={16}
                aria-hidden="true"
                className="h-4 w-4 shrink-0"
              />
            </Link>
          </article>
        ))}
      </div>
    </Band>
  );
}

/** Centered closing call to action. */
export function CtaSection({
  tone,
  title,
  text,
  cta,
}: {
  tone?: "white" | "grey";
  title: string;
  text: string;
  cta: { label: string; href: string };
}) {
  return (
    <Band tone={tone}>
      <div className="flex flex-col items-center text-center">
        <h2 className={headingClass}>{title}</h2>
        <p className="mt-[12px] text-[17px] font-normal leading-[27.2px] text-[#56536A]">{text}</p>
        <div className="mt-[24px] flex">
          <DiscussButton href={cta.href}>{cta.label}</DiscussButton>
        </div>
      </div>
    </Band>
  );
}
