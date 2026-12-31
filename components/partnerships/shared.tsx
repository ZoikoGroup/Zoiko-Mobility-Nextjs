import Image from "next/image";
import Link from "next/link";
import { AnimatedSection, SweepLink } from "@/components/shared";

export const container = "mx-auto w-full max-w-[1240px] px-4 sm:px-6 lg:px-[32px]";

/** 44px heading used beside images. */
export const splitHeadingClass =
  "max-w-[520px] text-[34px] font-bold leading-[40px] tracking-[-0.01em] text-[#1B1830] sm:text-[44px] sm:leading-[50.6px]";

/** 40px heading used above card grids. */
export const gridHeadingClass =
  "max-w-[560px] text-[32px] font-bold leading-[38px] tracking-[-0.01em] text-[#1B1830] sm:text-[40px] sm:leading-[46px]";

export const leadClass =
  "mt-[16px] text-[18px] font-normal leading-[30px] text-[#56536A] sm:text-[20px] sm:leading-[33px]";

export const cardClass = "overflow-hidden rounded-[16px] border border-[#E9E8EC] bg-[#FFFFFF]";

export const cardTitleClass = "text-[18px] font-semibold leading-[28.8px] text-[#1B1830]";

export const cardTextClass = "mt-[8px] text-[15px] font-normal leading-[24px] text-[#56536A]";

export const cardGridClass = "mt-[32px] grid grid-cols-1 gap-[24px] sm:grid-cols-2 lg:grid-cols-4 lg:gap-[32px]";

/** Orange call to action, linking to Become a Partner unless given another destination. */
export function DiscussButton({ href = "/become-a-partner", children }: { href?: string; children: string }) {
  return (
    <SweepLink
      href={href}
      className="h-[52px] items-center justify-center rounded-[10px] border-[1.5px] border-solid border-transparent bg-[#E8720C] px-[27.5px] text-[16px] font-semibold leading-[25.6px] text-[#FFFFFF] hover:border-[#E8720C]"
      fillClassName="bg-[#FFFFFF]"
      hoverTextClassName="group-hover/sweep:text-[#E8720C]"
    >
      {children}
    </SweepLink>
  );
}

/** Inline text link with the Figma right-arrow SVG icon. */
export function ArrowTextLink({ href, children }: { href: string; children: string }) {
  return (
    <Link
      href={href}
      className="inline-flex w-fit items-center gap-[8px] text-[15px] font-semibold leading-[24px] text-[#C1440C]"
    >
      <span>{children}</span>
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
export function Band({ tone = "white", children }: { tone?: "white" | "grey"; children: React.ReactNode }) {
  return (
    <AnimatedSection>
      <div className={`${tone === "grey" ? "bg-[#F7F7F9]" : "bg-[#FFFFFF]"} py-16 lg:py-[96px]`}>
        <div className={container}>{children}</div>
      </div>
    </AnimatedSection>
  );
}

/** Two equal columns: copy on the left, rounded image on the right. */
export function SplitLayout({
  image,
  alt,
  align = "center",
  children,
}: {
  image: string;
  alt: string;
  align?: "center" | "start";
  children: React.ReactNode;
}) {
  return (
    <div
      className={`grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-[48px] ${align === "start" ? "items-start" : "items-center"}`}
    >
      <div>{children}</div>
      <div className="relative aspect-[564/423] w-full overflow-hidden rounded-[24px]">
        <Image src={image} alt={alt} fill sizes="(min-width: 1024px) 564px, 100vw" className="object-cover" />
      </div>
    </div>
  );
}

/** Card with a photo on top, title and short description. */
export type ImageCard = { title: string; description: string; image: string; alt: string };

export function ImageCardGrid({ items }: { items: ImageCard[] }) {
  return (
    <div className={cardGridClass}>
      {items.map((item) => (
        <article key={item.title} className={cardClass}>
          <div className="relative aspect-[268/151] w-full">
            <Image
              src={item.image}
              alt={item.alt}
              fill
              sizes="(min-width: 1024px) 270px, (min-width: 640px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
          <div className="px-[24px] pt-[20px] pb-[24px]">
            <h3 className={cardTitleClass}>{item.title}</h3>
            <p className={cardTextClass}>{item.description}</p>
          </div>
        </article>
      ))}
    </div>
  );
}

/** Card with a title, short description and one or more arrow links. */
export type LinksCard = { title: string; description: string; links: { label: string; href: string }[] };

export function LinksCardGrid({ items }: { items: LinksCard[] }) {
  return (
    <div className={cardGridClass}>
      {items.map((item) => (
        <article key={item.title} className={`${cardClass} p-[24px]`}>
          <h3 className={cardTitleClass}>{item.title}</h3>
          <p className={cardTextClass}>{item.description}</p>
          <div className="mt-[16px] flex flex-col items-start gap-[9px]">
            {item.links.map((link) => (
              <ArrowTextLink key={link.href} href={link.href}>
                {link.label}
              </ArrowTextLink>
            ))}
          </div>
        </article>
      ))}
    </div>
  );
}

const trustLinks = [
  { label: "Safety", href: "/safety" },
  { label: "Privacy", href: "/privacy" },
  { label: "Security", href: "/security" },
  { label: "Accessibility", href: "/accessibility" },
  { label: "Responsible Technology", href: "/responsible-technology" },
];

/** Pill links to the Safety & Trust pages. */
export function TrustLinks() {
  return (
    <nav aria-label="Safety and trust topics" className="mt-[24px] flex max-w-[480px] flex-wrap gap-[10px]">
      {trustLinks.map((link) => (
        <Link
          key={link.href}
          href={link.href}
          className="inline-flex h-[40px] items-center rounded-full border border-[#E9E8EC] px-[16px] text-[15px] font-semibold leading-[24px] text-[#C1440C]"
        >
          {link.label}
        </Link>
      ))}
    </nav>
  );
}

/** Dark closing banner with a call to action. */
export function DiscussBanner({ title, text, cta }: { title: string; text: string; cta: string }) {
  return (
    <AnimatedSection>
      <div className="bg-[#15102A] py-16 lg:py-[96px]">
        <div className={`${container} flex flex-col items-center text-center`}>
          <h2 className="text-[24px] font-bold leading-[34px] text-[#FFFFFF] sm:text-[28px] sm:leading-[44.8px]">
            {title}
          </h2>
          <p className="mt-[16px] max-w-[580px] text-[17px] font-normal leading-[27.2px] text-[#FFFFFF]/70">{text}</p>
          <div className="mt-[28px] flex">
            <DiscussButton>{cta}</DiscussButton>
          </div>
        </div>
      </div>
    </AnimatedSection>
  );
}
