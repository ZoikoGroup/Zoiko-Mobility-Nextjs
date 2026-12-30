import Image from "next/image";
import Link from "next/link";

type PartnerMenuItem = {
  label: string;
  href: string;
  icon: string;
};

type PartnerColumn = {
  heading: string;
  flexBasisPx: number;
  paddingLeftPx?: number;
  rowHeightPx: number;
  items: PartnerMenuItem[];
};

const PARTNER_COLUMNS: PartnerColumn[] = [
  {
    heading: "TRANSPORTATION",
    flexBasisPx: 252.42,
    rowHeightPx: 62.55,
    items: [
      {
        label: "Fleet Partners",
        href: "/fleet-transportation",
        icon: "/images/menu/partners/fleet-partners.svg",
      },
      {
        label: "Transportation Partners",
        href: "/fleet-transportation",
        icon: "/images/menu/partners/transportation-partners.svg",
      },
    ],
  },
  {
    heading: "ORGANIZATIONS",
    flexBasisPx: 281.85,
    paddingLeftPx: 41.211884,
    rowHeightPx: 62.55,
    items: [
      {
        label: "Business Mobility",
        href: "/business-mobility",
        icon: "/images/menu/partners/business-mobility.svg",
      },
      {
        label: "Enterprise Enquiries",
        href: "/partner-enquiries",
        icon: "/images/menu/partners/enterprise-enquiries.svg",
      },
    ],
  },
  {
    heading: "PLACES & ECOSYSTEM",
    flexBasisPx: 288.47,
    paddingLeftPx: 41.211884,
    rowHeightPx: 56.66,
    items: [
      {
        label: "Airports & Travel",
        href: "/airports-travel-partnerships",
        icon: "/images/menu/partners/airports-travel.svg",
      },
      {
        label: "Cities & Public Sector",
        href: "/cities-public-sector-partnership",
        icon: "/images/menu/partners/cities-public-sector.svg",
      },
      {
        label: "Technology Partners",
        href: "/technology-partners",
        icon: "/images/menu/partners/technology-partners.svg",
      },
    ],
  },
];

export default function PartnersMenu({ onNavigate }: { onNavigate?: () => void }) {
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
      <div style={{ width: "100%" }}>
        <h2
          style={{
            margin: 0,
            color: "#340C50",
            fontSize: "43.051662px",
            fontWeight: 800,
            lineHeight: "47.36px",
            letterSpacing: "-0.008em",
          }}
        >
          Partners
        </h2>
        <div style={{ paddingTop: "2.943705px" }}>
          <p
            style={{
              margin: 0,
              color: "#4B4A57",
              fontSize: "20.900301px",
              fontWeight: 500,
              lineHeight: "1.2",
              letterSpacing: "-0.012em",
            }}
          >
            Work with Zoiko Mobility.
          </p>
        </div>
      </div>

      {/* Main row: 3 menu columns + divider + promo card */}
      <div
        style={{
          paddingTop: "14.718523px",
          width: "100%",
          display: "flex",
          flexDirection: "row",
          alignItems: "stretch",
          minHeight: "258.89px",
        }}
      >
        {PARTNER_COLUMNS.map((col) => (
          <div
            key={col.heading}
            style={{
              flex: `0 1 ${col.flexBasisPx}px`,
              width: `${col.flexBasisPx}px`,
              minWidth: 0,
              paddingLeft: col.paddingLeftPx ? `${col.paddingLeftPx}px` : undefined,
              display: "flex",
              flexDirection: "column",
              boxSizing: "border-box",
            }}
          >
            <div
              style={{
                padding: "18.398176px 0px 11.774837px",
                borderBottom: "1.427848px solid #D5D4E0",
              }}
            >
              <h3
                style={{
                  margin: 0,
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

            <div
              style={{
                paddingTop: "9.567027px",
                display: "flex",
                flexDirection: "column",
              }}
            >
              {col.items.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  onClick={onNavigate}
                  className="group/partner-item transition-opacity hover:opacity-85"
                  style={{
                    display: "flex",
                    alignItems: "center",
                    width: "100%",
                    height: `${col.rowHeightPx}px`,
                    paddingLeft: "1.471852px",
                    boxSizing: "border-box",
                  }}
                >
                  <span
                    style={{
                      flexShrink: 0,
                      paddingRight: "19.87002px",
                    }}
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
                    className="transition-colors group-hover/partner-item:text-[#EB6C17]"
                    style={{
                      color: "#2B0B4A",
                      fontSize: "17.147114px",
                      fontWeight: 600,
                      lineHeight: "1.2",
                      letterSpacing: "-0.018em",
                      whiteSpace: "nowrap",
                    }}
                  >
                    {item.label}
                  </span>

                  <span
                    style={{
                      flex: 1,
                      display: "flex",
                      justifyContent: "flex-end",
                      paddingLeft: "8px",
                    }}
                    aria-hidden="true"
                  >
                    <Image
                      src="/images/menu/partners/arrow-orange.svg"
                      alt=""
                      width={19}
                      height={14}
                      className="transition-transform duration-150 group-hover/partner-item:translate-x-0.5"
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
          style={{
            flex: "0 1 39.36px",
            width: "39.36px",
            position: "relative",
            alignSelf: "stretch",
          }}
          aria-hidden="true"
        >
          <div
            style={{
              position: "absolute",
              left: "19.87px",
              top: "-2.94px",
              width: "1.09px",
              height: "257.4px",
              backgroundColor: "#D5D4E0",
            }}
          />
        </div>

        {/* Right Promotional Card */}
        <div
          style={{
            flex: "0 1 264.93px",
            width: "264.93px",
            position: "relative",
            alignSelf: "stretch",
          }}
        >
          <div
            style={{
              position: "relative",
              top: "-1.47px",
              width: "100%",
              height: "245.63px",
              padding: "13.246679px 16.926332px 25.757393px",
              backgroundColor: "#EEE8F5",
              borderRadius: "10.302994px",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              boxSizing: "border-box",
            }}
          >
            <Image
              src="/images/menu/partners/become-partner-illustration.svg"
              alt=""
              width={90}
              height={77}
              style={{ width: "89.78px", height: "76.53px", display: "block" }}
            />

            <div style={{ paddingTop: "4.415557px" }}>
              <h4
                style={{
                  margin: 0,
                  color: "#2E0A4F",
                  fontSize: "25.757393px",
                  fontWeight: 800,
                  lineHeight: "1.2",
                  letterSpacing: "-0.025em",
                  textAlign: "center",
                  whiteSpace: "nowrap",
                }}
              >
                Become a partner
              </h4>
            </div>

            <div style={{ width: "100%", paddingTop: "13.982557px" }}>
              <Link
                href="/become-a-partner"
                onClick={onNavigate}
                className="transition-opacity hover:opacity-90"
                style={{
                  display: "flex",
                  width: "100%",
                  height: "42.68px",
                  alignItems: "center",
                  justifyContent: "center",
                  backgroundColor: "#340D56",
                  borderRadius: "4.415557px",
                }}
              >
                <span
                  style={{
                    color: "#FFFFFF",
                    fontSize: "17.956614px",
                    fontWeight: 600,
                    lineHeight: "1.2",
                    letterSpacing: "-0.018em",
                    whiteSpace: "nowrap",
                  }}
                >
                  Become a partner
                </span>
              </Link>
            </div>

            <div style={{ paddingTop: "16.926332px" }}>
              <Link
                href="/partner-ecosystem"
                onClick={onNavigate}
                className="group/explore transition-opacity hover:opacity-80"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "8.831114px",
                }}
              >
                <span
                  style={{
                    color: "#2E0A4F",
                    fontSize: "17.220648px",
                    fontWeight: 600,
                    lineHeight: "1.2",
                    letterSpacing: "-0.018em",
                    whiteSpace: "nowrap",
                  }}
                >
                  Explore partnerships
                </span>
                <Image
                  src="/images/menu/partners/arrow-cta-orange.svg"
                  alt=""
                  width={18}
                  height={18}
                  className="transition-transform duration-150 group-hover/explore:translate-x-0.5"
                  style={{ width: "17.66px", height: "17.66px", display: "block" }}
                />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
