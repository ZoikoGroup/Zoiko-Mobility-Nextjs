import { AnimatedSection } from "@/components/shared";
import { container, headingClass, leadClass } from "./shared";

export default function IdentityProtectionSection() {
  return (
    <AnimatedSection>
      <div className="bg-[#F7F7F9] py-16 lg:py-[96px]">
        <div className={container}>
          <h2 className={headingClass}>Identity and system protection</h2>

          <p className={leadClass}>
            Accounts and identities are part of the mobility ecosystem. Security requirements should address access,
            appropriate verification and protection of information. Technology and integrations should be evaluated
            for the protection needed in their context. Product-specific settings and capabilities are explained on the
            applicable operating-brand surface when verified.
          </p>
        </div>
      </div>
    </AnimatedSection>
  );
}
