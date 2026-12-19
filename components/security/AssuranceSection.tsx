import { AnimatedSection } from "@/components/shared";
import { container, headingClass, leadClass } from "./shared";

export default function AssuranceSection() {
  return (
    <AnimatedSection>
      <div className="bg-[#F7F7F9] py-16 lg:py-[96px]">
        <div className={container}>
          <h2 className={headingClass}>Evidence and partner assurance</h2>

          <p className={leadClass}>
            Public security information should reflect verified evidence and its scope. Organizations evaluating a
            partnership may use the approved partnership channel to discuss applicable assurance requirements.
          </p>
        </div>
      </div>
    </AnimatedSection>
  );
}
