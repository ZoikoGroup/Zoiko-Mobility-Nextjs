import { AnimatedSection } from "@/components/shared";
import { container, headingClass, leadClass } from "./shared";

export default function PreferencesSection() {
  return (
    <AnimatedSection>
      <div className="bg-[#F7F7F9] py-16 lg:py-[96px]">
        <div className={container}>
          <h2 className={headingClass}>Manage your website preferences</h2>

          <p className={leadClass}>
            Where preference controls are available, you can revisit your cookie settings. The relevant notices
            explain applicable options and how to exercise them.
          </p>
        </div>
      </div>
    </AnimatedSection>
  );
}
