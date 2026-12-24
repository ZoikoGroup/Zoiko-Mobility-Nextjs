import { AnimatedSection } from "@/components/shared";

export default function OpenRolesSection() {
  return (
    <AnimatedSection className="bg-white py-16 lg:py-24">
      <div className="mx-auto w-full px-4 sm:px-6 lg:px-8" style={{ maxWidth: "760px" }}>
        <h2
          className="text-[24px] font-bold leading-[27.6px] tracking-[-0.01em]"
          style={{ fontSize: "24px", lineHeight: "27.6px", color: "#1B1830" }}
        >
          Open roles
        </h2>

        <div
          className="mt-4 rounded-xl border bg-[#F7F7F9]"
          style={{
            marginTop: "16px",
            borderRadius: "12px",
            border: "1px solid #E1E0E6",
            backgroundColor: "#F7F7F9",
            padding: "20px 24px",
          }}
        >
          <p className="text-[17px] font-semibold leading-[27.2px]" style={{ color: "#1B1830" }}>
            We can&apos;t confirm current openings right now.
          </p>
          <p
            className="pt-2 text-[17px] font-normal leading-[27.2px]"
            style={{ paddingTop: "8px", maxWidth: "646.4px", color: "#56536A" }}
          >
            This is not a statement that there are no roles — only that a verified, current listing is not available
            through this page at present.
          </p>
        </div>
      </div>
    </AnimatedSection>
  );
}
