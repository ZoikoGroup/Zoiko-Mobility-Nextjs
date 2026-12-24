import { Band, headingClass } from "@/components/support/shared";

/** Grey "About this notice / page" band shared by the legal placeholder pages. */
export default function AboutNotice({
  title = "About this notice",
  paragraphs,
}: {
  title?: string;
  paragraphs: string[];
}) {
  return (
    <Band tone="grey">
      <div className="mx-auto max-w-[656px]">
        <h2 className={headingClass}>{title}</h2>
        <div className="mt-[16px] flex flex-col gap-[13px] text-[17px] font-normal leading-[28px] text-[#56536A]">
          {paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </div>
    </Band>
  );
}
