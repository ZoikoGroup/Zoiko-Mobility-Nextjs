import Link from "next/link";
import { AnimatedSection } from "@/components/shared";

const governanceLinks = [
  { label: "Safety", href: "/safety" },
  { label: "Privacy", href: "/privacy" },
  { label: "Accessibility", href: "/accessibility" },
  { label: "Security", href: "/security" },
];

export default function GovernanceSection() {
  return (
    <AnimatedSection className="bg-white py-16 lg:py-24">
      <div className="mx-auto w-full px-4 sm:px-6 lg:px-8" style={{ maxWidth: "1240px" }}>
        <div style={{ maxWidth: "640px" }}>
          <h2
            className="text-[32px] font-bold leading-[38px] tracking-[-0.01em] sm:text-[40px] sm:leading-[46px]"
            style={{ color: "#1B1830" }}
          >
            Governance and local permissions matter.
          </h2>

          <p className="pt-3 text-[17px] font-normal leading-[27.2px]" style={{ paddingTop: "12px", color: "#56536A" }}>
            Safety, privacy, accessibility and local permissions are important considerations in any site-specific
            coordination. No airport access, local permits or operating authority is established by this page.
          </p>
        </div>

        <ul className="flex flex-wrap items-center gap-2.5 pt-8" style={{ paddingTop: "32px", gap: "10px" }}>
          {governanceLinks.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className="inline-flex items-center justify-center rounded-full border text-[15px] font-semibold leading-6 transition-colors hover:border-[#C1440C] hover:text-[#1B1830]"
                style={{ padding: "7.8px 16.8px", borderColor: "#E1E0E6", color: "#C1440C" }}
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </AnimatedSection>
  );
}
