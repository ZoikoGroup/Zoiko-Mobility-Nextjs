import { AnimatedSection } from "@/components/shared";

const disciplines = [
  "Engineering",
  "Product",
  "Design",
  "Operations",
  "Safety",
  "Commercial strategy",
  "Partnerships",
];

export default function DisciplinesSection() {
  return (
    <AnimatedSection>
      <div className="bg-[#F7F7F9] py-16 lg:py-24" style={{ backgroundColor: "#F7F7F9" }}>
        <div className="mx-auto w-full px-4 sm:px-6 lg:px-8" style={{ maxWidth: "1240px" }}>
          <h2
            className="text-[24px] font-bold leading-[27.6px] tracking-[-0.01em]"
            style={{ fontSize: "24px", lineHeight: "27.6px", color: "#1B1830" }}
          >
            Disciplines
          </h2>

          <p
            className="pt-3 text-[17px] font-normal leading-[27.2px]"
            style={{ paddingTop: "12px", maxWidth: "640px", color: "#83808F" }}
          >
            These are the kinds of work Zoiko Mobility involves. They describe scope only and do not imply a current
            vacancy in any area.
          </p>

          <div
            className="grid grid-cols-1 gap-6 pt-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8"
            style={{ paddingTop: "24px" }}
          >
            {disciplines.map((item) => (
              <article
                key={item}
                className="flex flex-col rounded-2xl border bg-white p-6"
                style={{
                  borderRadius: "16px",
                  border: "1px solid #E1E0E6",
                  backgroundColor: "#FFFFFF",
                  padding: "24px",
                }}
              >
                <h3
                  className="text-[16px] font-bold leading-[25.6px]"
                  style={{ fontSize: "16px", lineHeight: "25.6px", color: "#1B1830" }}
                >
                  {item}
                </h3>
              </article>
            ))}
          </div>
        </div>
      </div>
    </AnimatedSection>
  );
}
