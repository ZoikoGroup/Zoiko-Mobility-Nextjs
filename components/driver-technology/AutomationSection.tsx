import { AnimatedSection } from "@/components/shared";
import { DriverTechArrowLink } from "./shared";

const principles = [
  "Rules appropriate to decision significance",
  "Evidence and accountability",
  "Human oversight of material decisions",
  "Proportionate privacy and security",
];

export default function AutomationSection() {
  return (
    <AnimatedSection>
      <div className="bg-[#1F1839] py-16 lg:py-[96px]">
        <div className="mx-auto w-full max-w-[1240px] px-4 sm:px-6 lg:px-[32px]">
          <h2 className="max-w-[520px] text-[34px] font-bold leading-[40px] tracking-[-0.01em] text-[#FFFFFF] sm:text-[44px] sm:leading-[50.6px]">
            Automation requires accountability
          </h2>

          <ul className="mt-[24px] flex flex-wrap gap-[10px]">
            {principles.map((item) => (
              <li
                key={item}
                className="rounded-full border border-[#FFFFFF]/25 px-[16px] py-[6px] text-[13px] font-medium leading-[20px] text-[#FFFFFF]"
              >
                {item}
              </li>
            ))}
          </ul>

          <p className="mt-[24px] max-w-[640px] text-[18px] font-normal leading-[30px] text-[#C9C7D1]">
            Automation should operate within defined rules appropriate to the significance of the decision, supported
            by appropriate information and accountability. Where decisions materially affect people, appropriate review
            and human governance should exist. Information should be handled proportionately and protected.
          </p>

          <div className="mt-[24px]">
            <DriverTechArrowLink href="/safety-and-trust/responsible-technology" tone="light">
              Explore Responsible Technology
            </DriverTechArrowLink>
          </div>
        </div>
      </div>
    </AnimatedSection>
  );
}
