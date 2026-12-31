import { AnimatedSection } from "@/components/shared";

const principles = [
  "Trust with evidence.",
  "Innovation with responsibility.",
  "Local reality over global assumption.",
  "Driver dignity.",
  "Ownership and accountability.",
];

export default function PrinciplesSection() {
  return (
    <AnimatedSection>
      <div className="bg-[#F7F7F9] py-16 lg:py-24" style={{ backgroundColor: "#F7F7F9" }}>
        <div className="mx-auto w-full px-4 sm:px-6 lg:px-8" style={{ maxWidth: "800px" }}>
          <h2
            className="text-[24px] font-bold leading-[27.6px] tracking-[-0.01em]"
            style={{ fontSize: "24px", lineHeight: "27.6px", color: "#1B1830" }}
          >
            Principles
          </h2>

          <p
            className="pt-3 text-[17px] font-normal leading-[27.2px]"
            style={{ paddingTop: "12px", color: "#83808F" }}
          >
            These are Zoiko Mobility&apos;s stated company principles — intended standards, not proof of universal
            employee experience.
          </p>

          <ul className="flex flex-col pt-6" style={{ paddingTop: "24px", rowGap: "14px" }}>
            {principles.map((item) => (
              <li
                key={item}
                className="rounded-[10px] border text-[17px] font-semibold leading-[27.2px]"
                style={{
                  borderRadius: "10px",
                  border: "1px solid #E1E0E6",
                  padding: "16px 20px",
                  color: "#1B1830",
                }}
              >
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </AnimatedSection>
  );
}
