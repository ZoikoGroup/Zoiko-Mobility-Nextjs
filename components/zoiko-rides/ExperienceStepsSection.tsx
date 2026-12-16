import { AnimatedSection } from "@/components/shared";

const steps = [
  {
    number: "1",
    lead: "Understand your options.",
    body: " Explore information about Zoiko Rides here.",
  },
  {
    number: "2",
    lead: "Visit Zoiko Rides.",
    body: " Continue to the rider-facing platform for current service information.",
  },
  {
    number: "3",
    lead: "Confirm eligibility and next steps",
    body: " on the product platform. Any booking, account or payment action belongs there.",
  },
];

export default function ExperienceStepsSection() {
  return (
    <AnimatedSection>
      <div className="bg-white pt-16 pb-20 lg:pt-24 lg:pb-28" style={{ paddingBottom: "113px" }}>
        <div className="mx-auto w-full px-4 sm:px-6 lg:px-8" style={{ maxWidth: "1240px" }}>
          <h2
            className="text-[34px] font-bold leading-[40px] tracking-[-0.01em] text-[#1B1830] sm:text-[44px] sm:leading-[50.6px]"
            style={{ maxWidth: "600px" }}
          >
            How the rider experience fits together
          </h2>

          <ol className="mt-10 flex flex-col gap-7">
            {steps.map((step) => (
              <li key={step.number} className="flex items-start gap-5">
                <span
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#EEECF6] text-[15px] font-bold leading-6 text-[#3A2E68]"
                  style={{ backgroundColor: "#EEECF6", color: "#3A2E68" }}
                >
                  {step.number}
                </span>
                <p
                  className="pt-1.5 text-[15px] font-normal leading-6 text-[#56536A]"
                  style={{ maxWidth: "624px", color: "#56536A" }}
                >
                  <strong className="font-bold text-[#56536A]">{step.lead}</strong>
                  {step.body}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </AnimatedSection>
  );
}
