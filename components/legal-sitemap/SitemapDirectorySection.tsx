"use client";

import Link from "next/link";
import { useId, useMemo, useState } from "react";
import { AnimatedSection } from "@/components/shared";

type SitemapItem = {
  label: string;
  note?: string;
  href?: string;
  isCurrent?: boolean;
};

type SitemapCategory = {
  title: string;
  items: SitemapItem[];
};

const categories: SitemapCategory[] = [
  {
    title: "Mobility",
    items: [
      { label: "About Zoiko Mobility", href: "/about-us" },
      { label: "Mobility Technology", href: "/mobility-technology" },
      { label: "Mobility Platform", href: "/mobility-platform" },
      { label: "Cities & Communities", href: "/cities-communities" },
    ],
  },
  {
    title: "Brands",
    items: [
      { label: "Our Brands", href: "/our-brands" },
      { label: "Zoiko Rides", href: "/zoiko-rides" },
      { label: "DriverXtra", href: "/driverxtra" },
    ],
  },
  {
    title: "What We Do",
    items: [
      { label: "Ride Platforms", href: "/ride-platforms" },
      { label: "Driver Technology", href: "/driver-technology" },
      { label: "Business Mobility", href: "/business-mobility" },
      { label: "Partner Ecosystem", href: "/partner-ecosystem" },
    ],
  },
  {
    title: "Safety & Trust",
    items: [
      { label: "Safety", href: "/safety" },
      { label: "Privacy", note: "(principles overview)", href: "/privacy" },
      { label: "Security", href: "/security" },
      { label: "Accessibility", href: "/accessibility" },
      { label: "Responsible Technology", href: "/responsible-technology" },
    ],
  },
  {
    title: "Partners",
    items: [
      { label: "Fleet & Transportation", href: "/fleet-transportation" },
      { label: "Technology Partners", href: "/technology-partners" },
      { label: "Become a Partner", href: "/become-a-partner" },
      { label: "Partner Enquiries", href: "/partner-enquiries" },
    ],
  },
  {
    title: "Business & Public Sector",
    items: [
      { label: "Business Partnerships", note: "(commercial)", href: "/business-mobility" },
      { label: "Airports & Travel", href: "/business-and-public-sector/airports-and-travel" },
      { label: "Cities & Public Sector", href: "/business-and-public-sector/cities-and-public-sector" },
    ],
  },
  {
    title: "Company",
    items: [
      { label: "About", href: "/about-us" },
      { label: "Leadership", href: "/company/leadership" },
      { label: "Our Story", href: "/company/our-story" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    title: "Newsroom & Resources",
    items: [
      { label: "News", href: "/newsroom/news" },
      { label: "Announcements", href: "/newsroom/announcements" },
      { label: "Insights", href: "/newsroom/insights" },
      { label: "Media Resources", href: "/newsroom/media-resources" },
      { label: "FAQ", href: "/newsroom/faq" },
    ],
  },
  {
    title: "Careers & Support",
    items: [
      { label: "Careers", href: "/careers" },
      { label: "Help / Support", href: "/support" },
      { label: "Accessibility Feedback", href: "/support/accessibility-feedback" },
    ],
  },
  {
    title: "Legal & Governance",
    items: [
      { label: "Privacy Notice", href: "/privacy" },
      { label: "Cookies", href: "/legal/cookies" },
      { label: "Terms of Use", href: "/legal/terms-of-use" },
      { label: "Security", href: "/legal/security" },
      { label: "Legal Notices", href: "/legal/notices" },
      { label: "Sitemap (current page)", isCurrent: true },
    ],
  },
];

export default function SitemapDirectorySection() {
  const [query, setQuery] = useState("");
  const inputId = useId();

  const filteredCategories = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return categories;

    return categories
      .map((cat) => {
        if (cat.title.toLowerCase().includes(q)) return cat;
        const matchingItems = cat.items.filter(
          (item) =>
            item.label.toLowerCase().includes(q) || (item.note ? item.note.toLowerCase().includes(q) : false)
        );
        return matchingItems.length > 0 ? { ...cat, items: matchingItems } : null;
      })
      .filter((cat): cat is SitemapCategory => cat !== null);
  }, [query]);

  return (
    <>
      <AnimatedSection>
        <div className="bg-[#F7F7F9] pt-[24px] pb-[36px]">
          <div className="mx-auto w-full max-w-[1240px] px-4 sm:px-6 lg:px-[32px]">
            <label htmlFor={inputId} className="block text-[15px] font-semibold leading-[24px] text-[#1B1830]">
              Find a page
            </label>

            <div className="mt-[8px]">
              <input
                id={inputId}
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search page names"
                className="h-[44px] w-full max-w-[480px] rounded-[10px] border border-[#E1E0E6] bg-[#FFFFFF] px-[16px] text-[16px] font-normal text-[#1B1830] placeholder:text-[#757575] focus:border-[#3A2E68] focus:outline-none"
              />
            </div>
          </div>
        </div>
      </AnimatedSection>

      <AnimatedSection className="bg-[#FFFFFF] pt-16 pb-16 lg:pt-[104px] lg:pb-[96px]">
        <div className="mx-auto w-full max-w-[1240px] px-4 sm:px-6 lg:px-[32px]">
          {filteredCategories.length === 0 ? (
            <p className="text-[17px] font-normal leading-[27.2px] text-[#83808F]">
              No pages match &ldquo;{query.trim()}&rdquo;.
            </p>
          ) : (
            <div className="grid grid-cols-1 gap-[24px] sm:grid-cols-2 lg:grid-cols-3">
              {filteredCategories.map((category) => (
                <section key={category.title} className="flex flex-col">
                  <h2 className="text-[17px] font-semibold leading-[27.2px] text-[#1B1830]">{category.title}</h2>

                  <ul className="mt-[14px] flex flex-col gap-[10px] pb-[32px]">
                    {category.items.map((item) => (
                      <li key={`${category.title}-${item.label}`} className="min-h-[27.2px]">
                        {item.isCurrent || !item.href ? (
                          <span className="text-[17px] font-normal leading-[27.2px] text-[#83808F]">{item.label}</span>
                        ) : (
                          <Link
                            href={item.href}
                            className="text-[17px] font-normal leading-[27.2px] text-[#56536A] transition-colors hover:text-[#C1440C]"
                          >
                            {item.label}
                            {item.note && (
                              <span className="text-[15px] leading-[23.25px] text-[#56536A]"> {item.note}</span>
                            )}
                          </Link>
                        )}
                      </li>
                    ))}
                  </ul>
                </section>
              ))}
            </div>
          )}
        </div>
      </AnimatedSection>
    </>
  );
}
