import { AnimatedSection } from "@/components/shared";

export default function ApproachSection() {
  return (
    <AnimatedSection className="bg-white">
      <div className="mx-auto w-full px-4 pb-16 sm:px-6 lg:px-8" style={{ maxWidth: "1240px" }}>
        <hr className="h-px w-full border-0" style={{ backgroundColor: "#E1E0E6" }} />

        <h2
          className="pt-14 text-[28px] font-bold leading-[32.2px] tracking-[-0.01em]"
          style={{ paddingTop: "56px", maxWidth: "720px", color: "#1B1830" }}
        >
          How does Zoiko Mobility work with airports and travel organizations?
        </h2>

        <p
          className="pt-4 text-[17px] font-normal leading-[28.05px]"
          style={{ paddingTop: "16px", maxWidth: "720px", color: "#56536A" }}
        >
          Zoiko Mobility Inc is a Zoiko Group company focused on mobility technology and the parent company of Zoiko
          Rides and DriverXtra. For airports, travel hubs and travel organizations, its approach is to evaluate
          coordination between transportation providers and travel organizations in line with local requirements and
          operational readiness. No airport booking, flight tracking, terminal maps or passenger records are provided
          through this page.
        </p>
      </div>
    </AnimatedSection>
  );
}
