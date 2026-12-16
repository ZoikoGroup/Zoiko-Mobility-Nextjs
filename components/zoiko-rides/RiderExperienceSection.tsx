import { AnimatedSection } from "@/components/shared";
import { DiscoverServicesIcon, ManageJourneysIcon, RequestJourneysIcon } from "./shared";

const features = [
  {
    icon: DiscoverServicesIcon,
    title: "Discover eligible services",
    description: "Understand the transportation options presented on the relevant Zoiko Rides experience.",
  },
  {
    icon: RequestJourneysIcon,
    title: "Request and plan journeys",
    description: "Explore journey-request and planning options where supported by the product.",
  },
  {
    icon: ManageJourneysIcon,
    title: "Manage eligible journeys",
    description: "Use the relevant product experience for journey-related information and actions, where available.",
  },
];

export default function RiderExperienceSection() {
  return (
    <AnimatedSection>
      <div className="bg-[#F7F7F9] py-16 lg:py-24" style={{ backgroundColor: "#F7F7F9" }}>
        <div className="mx-auto w-full max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <div className="max-w-[640px]">
            <h2 className="text-[32px] font-bold leading-[38px] tracking-[-0.01em] text-[#1B1830] sm:text-[40px] sm:leading-[46px]">
              Designed around the rider experience
            </h2>
            <p className="mt-3 text-[20px] font-normal leading-[33px] text-[#56536A]">
              Zoiko Rides is designed to help people understand and access eligible transportation services. Available
              features depend on the market and service.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            {features.map((item) => {
              const Icon = item.icon;
              return (
                <article
                  key={item.title}
                  className="flex flex-col rounded-[16px] border border-[#E1E0E6] bg-white p-6"
                  style={{ borderColor: "#E1E0E6" }}
                >
                  <div
                    className="flex h-11 w-11 items-center justify-center rounded-[10px] bg-[#EEECF6]"
                    style={{ backgroundColor: "#EEECF6" }}
                  >
                    <Icon />
                  </div>
                  <h4 className="mt-4 text-[18px] font-semibold leading-[28.8px] text-[#1B1830]">{item.title}</h4>
                  <p className="mt-2 text-[15px] font-normal leading-6 text-[#56536A]">{item.description}</p>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </AnimatedSection>
  );
}
