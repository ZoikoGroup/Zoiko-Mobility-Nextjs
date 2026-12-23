import { AnimatedSection } from "@/components/shared";

const controls = [
  {
    title: "Billing and payment",
    description: "Discuss who pays and how charges are agreed.",
  },
  {
    title: "Management and permissions",
    description: "Discuss who coordinates and approves arrangements.",
  },
  {
    title: "Reporting and records",
    description: "Discuss what information is needed and how access and retention are governed.",
  },
];

export default function ControlsSection() {
  return (
    <AnimatedSection>
      <div className="bg-[#F7F7F9] py-16 lg:py-[96px]">
        <div className="mx-auto w-full max-w-[1240px] px-4 sm:px-6 lg:px-[32px]">
          <h2 className="max-w-[640px] text-[32px] font-bold leading-[38px] tracking-[-0.01em] text-[#1B1830] sm:text-[40px] sm:leading-[46px]">
            Define the controls your organization needs
          </h2>

          <p className="mt-[16px] max-w-[640px] text-[18px] font-normal leading-[30px] text-[#56536A]">
            Discuss billing responsibilities, approval requirements, reporting needs and administration arrangements as
            part of evaluating service fit. Specific capabilities are described only where they are available and
            approved.
          </p>

          <div className="mt-[32px] grid grid-cols-1 gap-[24px] md:grid-cols-3">
            {controls.map((item) => (
              <article key={item.title} className="rounded-[16px] border border-[#E1E0E6] bg-[#FFFFFF] p-[24px]">
                <h3 className="text-[16px] font-semibold leading-[25.6px] text-[#1B1830]">{item.title}</h3>
                <p className="mt-[8px] text-[15px] font-normal leading-[24px] text-[#56536A]">{item.description}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </AnimatedSection>
  );
}
