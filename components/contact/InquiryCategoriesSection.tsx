import Link from "next/link";
import { AnimatedSection } from "@/components/shared";

type InquiryLink = {
  label: string;
  href: string;
};

type InquiryCard = {
  title: string;
  description: string;
  links?: InquiryLink[];
  note?: string;
};

const inquiryCards: InquiryCard[] = [
  {
    title: "General corporate inquiries",
    description: "For inquiries not covered by the categories on this page.",
    note: "A monitored corporate inquiry channel is not currently available through this page. Use one of the specific routes on this page instead, or see About Zoiko Mobility.",
  },
  {
    title: "Partnerships",
    description: "Start a new partnership, or follow up on an existing one.",
    links: [
      { label: "Explore partnership areas", href: "/partners" },
      { label: "Existing partner follow-up", href: "/partners/enquiries" },
    ],
  },
  {
    title: "Rider or driver support",
    description: "For help as a rider or driver, start with your brand.",
    links: [
      { label: "Zoiko Rides", href: "/zoiko-rides" },
      { label: "DriverXtra", href: "/driverxtra" },
    ],
    note: "A dedicated support contact route is not yet published on this page.",
  },
  {
    title: "Media inquiries",
    description: "For journalists and media researchers.",
    links: [{ label: "Media Resources", href: "/newsroom/media-resources" }],
  },
  {
    title: "Privacy",
    description: "Questions about personal data and privacy rights.",
    links: [{ label: "Privacy", href: "/safety-and-trust/privacy" }],
  },
  {
    title: "Security",
    description: "Security concerns or responsible disclosure guidance.",
    links: [{ label: "Security", href: "/safety-and-trust/security" }],
  },
  {
    title: "Accessibility",
    description: "Feedback about the accessibility of our digital products.",
    links: [{ label: "Accessibility", href: "/safety-and-trust/accessibility" }],
  },
  {
    title: "Safety or urgent concerns",
    description: "General safety information. If someone is in immediate danger, contact local emergency services.",
    links: [{ label: "Safety", href: "/safety-and-trust/safety" }],
  },
];

export default function InquiryCategoriesSection() {
  return (
    <AnimatedSection>
      <div className="bg-[#F7F7F9] py-16 lg:py-[96px]">
        <div className="mx-auto w-full max-w-[1240px] px-4 sm:px-6 lg:px-[32px]">
          <h2 className="text-[24px] font-bold leading-[27.6px] tracking-[-0.01em] text-[#1B1830]">
            Choose the reason for your inquiry
          </h2>

          <div className="mt-[24px] grid grid-cols-1 gap-[24px] md:grid-cols-2 lg:grid-cols-3">
            {inquiryCards.map((card) => (
              <article
                key={card.title}
                className="flex flex-col rounded-[16px] border border-[#E1E0E6] bg-[#FFFFFF] p-[24px]"
              >
                <h3 className="text-[17px] font-bold leading-[27.2px] text-[#1B1830]">{card.title}</h3>

                <p className="mt-[8px] text-[15px] font-normal leading-[24px] text-[#56536A]">{card.description}</p>

                {card.links && card.links.length > 0 && (
                  <div className="mt-[12px] flex flex-col gap-[6px]">
                    {card.links.map((link) => (
                      <Link
                        key={link.label}
                        href={link.href}
                        className="group/link inline-flex w-fit items-center gap-[6px] pt-[4px] text-[15px] font-semibold leading-[24px] text-[#C1440C] transition-colors hover:text-[#1B1830]"
                      >
                        <span>{link.label}</span>
                        <span
                          aria-hidden="true"
                          className="transition-transform duration-150 group-hover/link:translate-x-0.5"
                        >
                          →
                        </span>
                      </Link>
                    ))}
                  </div>
                )}

                {card.note && (
                  <p className="mt-[12px] text-[15px] font-normal leading-[24px] text-[#83808F]">{card.note}</p>
                )}
              </article>
            ))}
          </div>
        </div>
      </div>
    </AnimatedSection>
  );
}
