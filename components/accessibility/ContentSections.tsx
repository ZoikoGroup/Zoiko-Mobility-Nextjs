import { AccessibilityArrowLink } from "./shared";
import TextSection from "./TextSection";

export function DigitalAccessibilitySection() {
  return (
    <TextSection
      tone="grey"
      title="Digital accessibility"
      lead="Digital accessibility is a design and testing requirement. Our target is WCAG 2.2 Level AA, with stronger internal interaction targets where practical. A target is not the same as a verified conformance result. Scope and actual testing information should be published only after review."
    />
  );
}

export function AccessibleMobilitySection() {
  return (
    <TextSection
      tone="grey"
      title="Accessible mobility"
      lead="Mobility happens in different places and operating environments. Accessible transportation depends on actual vehicles, services, local rules and approved partner capabilities. Check the relevant operating brand for current options."
    />
  );
}

export function StatementSection() {
  return (
    <TextSection
      title="Accessibility statement"
      lead="Our digital design target is WCAG 2.2 AA. Verified accessibility assessment details are not published on this page at present."
    />
  );
}

export function FeedbackSection() {
  return (
    <TextSection
      tone="grey"
      id="accessibility-feedback"
      title="Accessibility feedback"
      lead="If you have difficulty accessing information on this website, use the verified feedback option below when available. You do not need to disclose a diagnosis or medical history to explain a barrier."
    >
      <p className="mt-[16px] max-w-[640px] text-[14px] font-normal leading-[22.4px] text-[#56536A]">
        A verified corporate accessibility feedback channel is not listed here at present. For rider or driver
        services, use the official operating-brand support channel you already know.
      </p>

      <div className="mt-[16px]">
        <AccessibilityArrowLink href="/privacy">Explore Privacy, for questions about personal data</AccessibilityArrowLink>
      </div>
    </TextSection>
  );
}
