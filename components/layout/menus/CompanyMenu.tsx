import Image from "next/image";
import Link from "next/link";

type CompanyMenuItem = {
  label: string;
  href: string;
  icon: string;
  external?: boolean;
};

type CompanyColumn = {
  heading: string;
  widthClass: string;
  rowHeightPx: number;
  items: CompanyMenuItem[];
};

const COMPANY_COLUMNS: CompanyColumn[] = [
  {
    heading: "COMPANY",
    widthClass: "w-full xl:w-[252.42px]",
    rowHeightPx: 62.55,
    items: [
      {
        label: "About Zoiko Mobility",
        href: "/about-us",
        icon: "/images/menu/company/about-zoiko-mobility.svg",
      },
      {
        label: "Our Story",
        href: "/our-story",
        icon: "/images/menu/company/our-story.svg",
      },
    ],
  },
  {
    heading: "PEOPLE & GROUP",
    widthClass: "w-full xl:w-[281.85px] xl:pl-[41.21px]",
    rowHeightPx: 62.55,
    items: [
      {
        label: "Leadership",
        href: "/leadership",
        icon: "/images/menu/company/leadership.svg",
      },
      {
        label: "Zoiko Group",
        href: "/company/zoiko-group",
        icon: "/images/menu/company/zoiko-group.svg",
        external: true,
      },
    ],
  },
  {
    heading: "CONNECT",
    widthClass: "w-full xl:w-[288.47px] xl:pl-[41.21px]",
    rowHeightPx: 56.66,
    items: [
      {
        label: "Careers",
        href: "/careers",
        icon: "/images/menu/company/careers.svg",
      },
      {
        label: "FAQ",
        href: "/frequently-asked-questions",
        icon: "/images/menu/company/faq.svg",
      },
      {
        label: "Contact",
        href: "/company/contact",
        icon: "/images/menu/company/contact.svg",
      },
    ],
  },
];

export default function CompanyMenu({ onNavigate }: { onNavigate?: () => void }) {
  return (
    <div
      style={{
        width: "min(1176px, calc(100vw - 32px))",
        padding: "26.493359px 14.718523px 18.398176px 33.116699px",
        borderRadius: "10.302994px",
        backgroundColor: "#FFFFFF",
        boxShadow:
          "0px 1.78481px 5.35443px 0px rgba(10, 5, 30, 0.08), 0px 13.24668px 36.79626px 0px rgba(10, 5, 30, 0.28)",
        fontFamily: "var(--font-inter-tight), var(--font-inter), sans-serif",
      }}
    >
      {/* Top heading block */}
      <div className="w-full">
        <h2
          style={{
            color: "#340C50",
            fontSize: "43.051662px",
            fontWeight: 800,
            lineHeight: "47.36px",
            letterSpacing: "-0.008em",
          }}
        >
          Company
        </h2>
        <div style={{ paddingTop: "2.943705px" }}>
          <p
            style={{
              color: "#4B4A57",
              fontSize: "20.900301px",
              fontWeight: 500,
              lineHeight: "1.2",
              letterSpacing: "-0.012em",
            }}
          >
            About Zoiko Mobility Inc.
          </p>
        </div>
      </div>

      {/* Main row: 3 menu columns + divider + promo card */}
      <div style={{ paddingTop: "14.718523px" }}>
        <div className="flex flex-col gap-6 lg:flex-row lg:items-stretch lg:gap-4 xl:min-h-[245.8px] xl:gap-0">
          {COMPANY_COLUMNS.map((col) => (
            <div
              key={col.heading}
              className={`flex flex-col lg:min-w-0 lg:flex-1 xl:flex-none ${col.widthClass}`}
            >
              <div
                style={{
                  padding: "18.398176px 0px 11.774837px",
                  borderBottom: "1.427848px solid #D5D4E0",
                }}
              >
                <h3
                  style={{
                    color: "#2E0A4F",
                    fontSize: "16.631927px",
                    fontWeight: 700,
                    lineHeight: "1.2",
                    letterSpacing: "0.012em",
                    textTransform: "uppercase",
                  }}
                >
                  {col.heading}
                </h3>
              </div>

              <div className="flex flex-col" style={{ paddingTop: "9.567027px" }}>
                {col.items.map((item) => (
                  <Link
                    key={item.label}
                    href={item.href}
                    target={item.external ? "_blank" : undefined}
                    rel={item.external ? "noopener noreferrer" : undefined}
                    onClick={onNavigate}
                    className="group/company-item flex w-full items-center transition-opacity hover:opacity-85"
                    style={{
                      height: `${col.rowHeightPx}px`,
                      paddingLeft: "1.471852px",
                    }}
                  >
                    <span
                      className="shrink-0"
                      style={{ paddingRight: "19.87002px" }}
                      aria-hidden="true"
                    >
                      <Image
                        src={item.icon}
                        alt=""
                        width={33}
                        height={33}
                        style={{ width: "32.37px", height: "32.37px", display: "block" }}
                      />
                    </span>

                    <span
                      className="whitespace-nowrap transition-colors group-hover/company-item:text-[#EE6F19]"
                      style={{
                        color: "#2B0B4A",
                        fontSize: "17.147114px",
                        fontWeight: 600,
                        lineHeight: "1.2",
                        letterSpacing: "-0.018em",
                      }}
                    >
                      {item.label}
                    </span>

                    {item.external && (
                      <span
                        className="shrink-0"
                        style={{ paddingLeft: "13.246679px" }}
                        aria-hidden="true"
                      >
                        <Image
                          src="/images/menu/company/external-link.svg"
                          alt=""
                          width={20}
                          height={20}
                          style={{ width: "19.87px", height: "19.87px", display: "block" }}
                        />
                      </span>
                    )}

                    <span className="flex flex-1 justify-end pl-2" aria-hidden="true">
                      <Image
                        src="/images/menu/company/arrow-orange.svg"
                        alt=""
                        width={19}
                        height={14}
                        className="transition-transform duration-150 group-hover/company-item:translate-x-0.5"
                        style={{ width: "18.39px", height: "13.98px", display: "block" }}
                      />
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          ))}

          {/* Vertical divider */}
          <div
            className="hidden shrink-0 lg:relative lg:block lg:w-[24px] xl:w-[39.36px]"
            aria-hidden="true"
          >
            <div
              className="lg:left-1/2 xl:left-[19.87px]"
              style={{
                position: "absolute",
                top: "-2.94px",
                width: "1.09px",
                height: "259.03px",
                backgroundColor: "#D5D4E0",
              }}
            />
          </div>

          {/* Right Promotional Card */}
          <div className="relative shrink-0 lg:w-[250px] xl:w-[264.93px]">
            <div
              className="flex flex-col items-center xl:relative xl:-top-[1.47px]"
              style={{
                width: "100%",
                minHeight: "247.27px",
                padding: "13.246679px 16.926332px 25.757393px",
                backgroundColor: "#EEE8F5",
                borderRadius: "10.302994px",
              }}
            >
              <div style={{ paddingTop: "1.471852px" }}>
                <Image
                  src="/images/menu/company/company-overview-illustration.svg"
                  alt=""
                  width={83}
                  height={83}
                  style={{ width: "82.41px", height: "82.41px", display: "block" }}
                />
              </div>

              <div style={{ paddingTop: "10.302994px" }}>
                <h4
                  className="whitespace-nowrap text-center"
                  style={{
                    color: "#2E0A4F",
                    fontSize: "25.757393px",
                    fontWeight: 800,
                    lineHeight: "1.2",
                    letterSpacing: "-0.025em",
                  }}
                >
                  Company overview
                </h4>
              </div>

              <div className="w-full" style={{ paddingTop: "20.605896px" }}>
                <Link
                  href="/about-us"
                  onClick={onNavigate}
                  className="flex w-full items-center justify-center transition-opacity hover:opacity-90"
                  style={{
                    height: "42.68px",
                    gap: "8.831114px",
                    backgroundColor: "#340D56",
                    borderRadius: "4.415557px",
                  }}
                >
                  <span
                    className="whitespace-nowrap"
                    style={{
                      color: "#FFFFFF",
                      fontSize: "17.956614px",
                      fontWeight: 600,
                      lineHeight: "1.2",
                      letterSpacing: "-0.018em",
                    }}
                  >
                    Company overview
                  </span>
                  <Image
                    src="/images/menu/company/arrow-white.svg"
                    alt=""
                    width={18}
                    height={18}
                    style={{ width: "17.66px", height: "17.66px", display: "block" }}
                  />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
