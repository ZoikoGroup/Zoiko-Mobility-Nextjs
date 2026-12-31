import Image from "next/image";
import { AnimatedSection } from "@/components/shared";

const steps = [
  {
    number: "1",
    title: "Discovery",
    description: "Understand the site, organization and coordination need.",
  },
  {
    number: "2",
    title: "Assessment",
    description: "Review timing, capacity, access and operational fit.",
  },
  {
    number: "3",
    title: "Agreement",
    description: "Review responsibilities and terms where a proposal is authorized.",
  },
  {
    number: "4",
    title: "Readiness",
    description: "Proceed only after applicable approvals and site-specific checks.",
  },
];

export default function EvaluationSection() {
  return (
    <AnimatedSection>
      <div className="bg-[#F7F7F9] py-16 lg:py-24" style={{ backgroundColor: "#F7F7F9" }}>
        <div
          className="mx-auto grid w-full grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:gap-12 lg:px-8"
          style={{ maxWidth: "1240px" }}
        >
          <div className="flex flex-col items-start">
            <h2
              className="text-[34px] font-bold leading-[40px] tracking-[-0.01em] sm:text-[44px] sm:leading-[50.6px]"
              style={{ maxWidth: "520px", color: "#1B1830" }}
            >
              How a potential coordination is evaluated.
            </h2>

            <ol
              className="flex w-full flex-col gap-7 pt-7 pb-4"
              style={{ paddingTop: "28px", paddingBottom: "17px", rowGap: "28px" }}
            >
              {steps.map((step) => (
                <li key={step.number} className="flex items-start gap-5" style={{ columnGap: "20px" }}>
                  <span
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#EEECF6] text-[15px] font-bold leading-6 text-[#3A2E68]"
                    style={{ backgroundColor: "#EEECF6", color: "#3A2E68" }}
                  >
                    {step.number}
                  </span>
                  <div>
                    <h4 className="text-[17px] font-semibold leading-[27.2px]" style={{ color: "#1B1830" }}>
                      {step.title}
                    </h4>
                    <p className="pt-1.5 text-[15px] font-normal leading-6" style={{ paddingTop: "6px", color: "#56536A" }}>
                      {step.description}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <div className="relative h-[280px] w-full overflow-hidden rounded-[24px] sm:h-[360px] lg:h-[423px]">
            <Image
              src="/images/airports-travel-partnerships/evaluation-meeting.webp"
              alt="Two professionals shaking hands across a glass table during a meeting"
              fill
              sizes="(min-width: 1024px) 564px, 100vw"
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </AnimatedSection>
  );
}
