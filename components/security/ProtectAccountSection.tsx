import { AnimatedSection } from "@/components/shared";
import { container, headingClass, leadClass } from "./shared";

const sources = [
  {
    title: "Zoiko Rides",
    description:
      "A verified rider support link is not listed here. Use the official Zoiko Rides service you already know.",
  },
  {
    title: "DriverXtra",
    description:
      "A verified DriverXtra support link is not listed here. Use the official DriverXtra service you already know.",
  },
  {
    title: "Corporate message",
    description:
      "Verify through an independently known official company source. Do not use contact details from a suspicious message.",
  },
];

export default function ProtectAccountSection() {
  return (
    <AnimatedSection>
      <div id="protect-your-account" className="scroll-mt-24 bg-[#F7F7F9] py-16 lg:py-[96px]">
        <div className={container}>
          <h2 className={headingClass}>Protect your account</h2>

          <p className={leadClass}>
            Use the official app or website you already trust to review account activity or seek help. Do not provide
            passwords, verification codes or payment credentials to someone who contacts you unexpectedly. If you
            suspect account misuse, use the relevant operating brand&apos;s official support route where available.
          </p>

          <div className="mt-[32px] grid grid-cols-1 gap-[24px] md:grid-cols-3">
            {sources.map((item) => (
              <article key={item.title} className="rounded-[16px] border border-[#E1E0E6] bg-[#FFFFFF] p-[24px]">
                <h3 className="text-[16px] font-semibold leading-[25.6px] text-[#1B1830]">{item.title}</h3>
                <p className="mt-[8px] text-[14px] font-normal leading-[22.4px] text-[#56536A]">{item.description}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </AnimatedSection>
  );
}
