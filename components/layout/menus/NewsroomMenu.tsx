import Image from "next/image";
import Link from "next/link";

type NewsroomItem = {
  label: string;
  href: string;
  icon: string;
  rowHeightPx: number;
  hasBottomBorder?: boolean;
};

type NewsroomColumn = {
  id: string;
  flexBasisPx: number;
  paddingLeftPx?: number;
  iconPaddingRightPx: number;
  arrowPaddingRightPx: number;
  items: NewsroomItem[];
};

const NEWSROOM_COLUMNS: NewsroomColumn[] = [
  {
    id: "col-1",
    flexBasisPx: 369.43,
    iconPaddingRightPx: 27.229237,
    arrowPaddingRightPx: 8.095183,
    items: [
      {
        label: "News",
        href: "/news",
        icon: "/images/menu/newsroom/news.svg",
        rowHeightPx: 112.59,
        hasBottomBorder: true,
      },
      {
        label: "Insights",
        href: "/insights",
        icon: "/images/menu/newsroom/insights.svg",
        rowHeightPx: 100.08,
      },
    ],
  },
  {
    id: "col-2",
    flexBasisPx: 430.51,
    paddingLeftPx: 45.627415,
    iconPaddingRightPx: 23.549585,
    arrowPaddingRightPx: 2.207774,
    items: [
      {
        label: "Company Announcements",
        href: "/announcements",
        icon: "/images/menu/newsroom/company-announcements.svg",
        rowHeightPx: 112.59,
        hasBottomBorder: true,
      },
      {
        label: "Media Resources",
        href: "/media-resources",
        icon: "/images/menu/newsroom/media-resources.svg",
        rowHeightPx: 100.08,
      },
    ],
  },
];

export default function NewsroomMenu({ onNavigate }: { onNavigate?: () => void }) {
  return (
    <div
      style={{
        width: "min(1176px, calc(100vw - 32px))",
        padding: "26.493359px 14.718523px 25.757393px 33.116699px",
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
          Newsroom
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
            Corporate news, announcements and perspectives.
          </p>
        </div>
      </div>

      {/* Main row: 2 columns + divider + Visit Newsroom promo card */}
      <div
        style={{
          paddingTop: "13.982557px",
          width: "100%",
          display: "flex",
          flexDirection: "row",
          alignItems: "stretch",
          minHeight: "252.43px",
        }}
      >
        {NEWSROOM_COLUMNS.map((col) => (
          <div
            key={col.id}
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
            {col.items.map((item) => (
              <div
                key={item.label}
                style={{
                  width: "100%",
                  borderBottom: item.hasBottomBorder
                    ? "1.427848px solid #D5D4E0"
                    : undefined,
                }}
              >
                <Link
                  href={item.href}
                  onClick={onNavigate}
                  className="group/news-item transition-opacity hover:opacity-85"
                  style={{
                    display: "flex",
                    alignItems: "center",
                    width: "100%",
                    height: `${item.rowHeightPx}px`,
                    paddingLeft: "3.679626px",
                    boxSizing: "border-box",
                  }}
                >
                  <span
                    style={{
                      flexShrink: 0,
                      paddingRight: `${col.iconPaddingRightPx}px`,
                    }}
                    aria-hidden="true"
                  >
                    <Image
                      src={item.icon}
                      alt=""
                      width={52}
                      height={52}
                      style={{ width: "51.51px", height: "51.51px", display: "block" }}
                    />
                  </span>

                  <span
                    className="transition-colors group-hover/news-item:text-[#EE6F19]"
                    style={{
                      color: "#2B0B4A",
                      fontSize: "23.991146px",
                      fontWeight: 600,
                      lineHeight: "1.2",
                      letterSpacing: "-0.026em",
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
                      paddingRight: `${col.arrowPaddingRightPx}px`,
                    }}
                    aria-hidden="true"
                  >
                    <Image
                      src="/images/menu/newsroom/arrow-orange.svg"
                      alt=""
                      width={23}
                      height={23}
                      className="transition-transform duration-150 group-hover/news-item:translate-x-0.5"
                      style={{ width: "22.08px", height: "22.08px", display: "block" }}
                    />
                  </span>
                </Link>
              </div>
            ))}
          </div>
        ))}

        {/* Vertical divider */}
        <div
          style={{
            flex: "0 1 45.98px",
            width: "45.98px",
            position: "relative",
            alignSelf: "stretch",
          }}
          aria-hidden="true"
        >
          <div
            style={{
              position: "absolute",
              left: "26.49px",
              top: "-2.21px",
              width: "1.09px",
              height: "241.37px",
              backgroundColor: "#D5D4E0",
            }}
          />
        </div>

        {/* Right Promotional Card */}
        <div
          style={{
            flex: "0 1 279.65px",
            width: "279.65px",
            position: "relative",
            alignSelf: "stretch",
          }}
        >
          <div
            style={{
              position: "relative",
              top: "-0.74px",
              width: "100%",
              height: "239.18px",
              padding: "13.982557px 16.926332px",
              backgroundColor: "#EEE8F5",
              borderRadius: "10.302994px",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              boxSizing: "border-box",
            }}
          >
            <Image
              src="/images/menu/newsroom/visit-newsroom-illustration.svg"
              alt=""
              width={118}
              height={118}
              style={{ width: "117.74px", height: "117.74px", display: "block" }}
            />

            <div style={{ width: "100%", paddingTop: "23.549585px" }}>
              <Link
                href="/news"
                onClick={onNavigate}
                className="transition-opacity hover:opacity-90"
                style={{
                  display: "flex",
                  width: "100%",
                  height: "42.68px",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: "10.302994px",
                  backgroundColor: "#340D56",
                  borderRadius: "4.415557px",
                }}
              >
                <span
                  style={{
                    color: "#FFFFFF",
                    fontSize: "20.973927px",
                    fontWeight: 600,
                    lineHeight: "1.2",
                    letterSpacing: "-0.018em",
                    whiteSpace: "nowrap",
                  }}
                >
                  Visit Newsroom
                </span>
                <Image
                  src="/images/menu/newsroom/arrow-white.svg"
                  alt=""
                  width={21}
                  height={21}
                  style={{ width: "20.6px", height: "20.6px", display: "block" }}
                />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
