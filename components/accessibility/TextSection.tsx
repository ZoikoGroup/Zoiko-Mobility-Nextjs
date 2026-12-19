import { AnimatedSection } from "@/components/shared";
import { container, headingClass, leadClass } from "./shared";

/** Simple heading + lead paragraph band used by several accessibility sections. */
export default function TextSection({
  title,
  lead,
  tone = "white",
  id,
  children,
}: {
  title: string;
  lead: string;
  tone?: "white" | "grey";
  id?: string;
  children?: React.ReactNode;
}) {
  return (
    <AnimatedSection>
      <div
        id={id}
        className={`${tone === "grey" ? "bg-[#F7F7F9]" : "bg-[#FFFFFF]"} scroll-mt-24 py-16 lg:py-[96px]`}
      >
        <div className={container}>
          <h2 className={headingClass}>{title}</h2>
          <p className={leadClass}>{lead}</p>
          {children}
        </div>
      </div>
    </AnimatedSection>
  );
}
