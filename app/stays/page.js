import { headers } from "next/headers";
import { Inter } from "next/font/google";
import { getClientData } from "../../lib/getClientData";
import StayCarousel from "./StayCarousel";

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

export default async function Stays() {
  const headersList = await headers();
  const host = headersList.get("host");
  const hostname = host.split(":")[0];
  const parts = hostname.split(".");
  const subdomain = parts.length > 1 ? parts[0] : null;
  const data = getClientData(subdomain);

  if (!data) {
    return <div>No stays found</div>;
  }

  const phone = data.phone || "+919582956085";
  const waPhone = phone.replace("+", "");

  return (
    <div
      className={inter.className}
      style={{
        backgroundColor: "#ffffff",
        color: "#1a1a1a",
        minHeight: "100vh",
        margin: 0,
        padding: 0,
      }}
    >
      {/* ── RESPONSIVE STYLES ── */}
      <style>{`
        @media (min-width: 768px) {
          .stays-list {
            gap: 72px !important;
          }
          .stay-article {
            display: flex;
            flex-direction: row;
            align-items: flex-start;
            gap: 52px;
          }
          .stay-carousel-wrap {
            width: 52%;
            flex-shrink: 0;
          }
          .stay-carousel-wrap > div {
            margin-bottom: 0 !important;
          }
          .stay-text-wrap {
            flex: 1;
            padding-top: 6px;
          }
          .stay-text-wrap h2 {
            font-size: 22px !important;
          }
          .stay-text-wrap p {
            font-size: 15px !important;
          }
        }
      `}</style>

      {/* ── NAV ── */}
      <nav
        style={{
          position: "sticky",
          top: 0,
          zIndex: 100,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          padding: "18px 24px",
          backgroundColor: "rgba(255,255,255,0.95)",
          backdropFilter: "blur(12px)",
          WebkitBackdropFilter: "blur(12px)",
          borderBottom: "1px solid #efefef",
        }}
      >
        {/* Back arrow */}
        <a
          href="/"
          style={{
            display: "flex",
            alignItems: "center",
            color: "#1a1a1a",
            textDecoration: "none",
          }}
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M19 12H5" />
            <polyline points="12 19 5 12 12 5" />
          </svg>
        </a>

        {/* Brand */}
        <span
          style={{
            fontWeight: 700,
            letterSpacing: "0.20em",
            fontSize: 14,
            textTransform: "uppercase",
            color: "#111",
          }}
        >
          {data.name}
        </span>

        {/* Spacer to keep HAVEN centred */}
        <div style={{ width: 20 }} />
      </nav>

      {/* ── PAGE HEADER ── */}
      <header style={{ padding: "36px 24px 28px" }}>
        <h1
          style={{
            fontSize: 32,
            fontWeight: 600,
            margin: "0 0 14px",
            letterSpacing: "-0.02em",
            lineHeight: 1.15,
            color: "#111",
          }}
        >
          The Stay
        </h1>
        <p
          style={{
            fontSize: 14,
            color: "#777",
            lineHeight: 1.7,
            margin: 0,
            fontWeight: 400,
          }}
        >
          {data.staysDescription ||
            "Discover a handpicked selection of boutique stays designed for the mindful traveler. From cliffside glass houses to restored heritage stone homes, each space offers a unique narrative of luxury and peace."}
        </p>
      </header>

      {/* ── STAYS LIST ── */}
      <main style={{ padding: "4px 24px 0" }}>
        <div className="stays-list" style={{ display: "flex", flexDirection: "column", gap: 52 }}>
          {data.stays.map((stay, i) => (
            <article key={i} className="stay-article">

              {/* ── Carousel (left on desktop) ── */}
              <div className="stay-carousel-wrap">
                <StayCarousel
                  images={stay.images || []}
                  name={stay.name}
                />
              </div>

              {/* ── Text + CTA (right on desktop) ── */}
              <div className="stay-text-wrap">
                {/* Name */}
                <h2
                  style={{
                    fontSize: 18,
                    fontWeight: 600,
                    margin: "0 0 8px",
                    letterSpacing: "0.005em",
                    color: "#111",
                    lineHeight: 1.3,
                  }}
                >
                  {stay.name}
                </h2>

                {/* Description */}
                <p
                  style={{
                    fontSize: 13,
                    color: "#777",
                    margin: "0 0 18px",
                    lineHeight: 1.65,
                    fontWeight: 400,
                  }}
                >
                  {stay.description}
                </p>

                {/* Price row + CTA */}
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                  }}
                >
                {/* Price */}
                <div>
                  <span
                    style={{
                      fontSize: 15,
                      fontWeight: 600,
                      color: "#111",
                    }}
                  >
                    ₹{stay.price?.toLocaleString("en-IN")}
                  </span>
                  <span
                    style={{
                      fontSize: 12,
                      color: "#aaa",
                      marginLeft: 4,
                      fontWeight: 400,
                    }}
                  >
                    / night
                  </span>
                </div>

                {/* Inquire Now */}
                <a
                  href={`https://wa.me/${waPhone}?text=${encodeURIComponent(`Hi, I saw your stay and am interested in booking ${stay.name}.`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 6,
                    padding: "10px 18px",
                    borderRadius: 999,
                    backgroundColor: "#7C9CB4",
                    color: "#ffffff",
                    fontSize: 13,
                    fontWeight: 500,
                    textDecoration: "none",
                    letterSpacing: "0.01em",
                    whiteSpace: "nowrap",
                  }}
                >
                  {/* Arrow icon */}
                  <svg
                    width="13"
                    height="13"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <line x1="5" y1="12" x2="19" y2="12" />
                    <polyline points="12 5 19 12 12 19" />
                  </svg>
                  Inquire Now
                </a>
                </div>
              </div>{/* end stay-text-wrap */}

            </article>
          ))}
        </div>
      </main>

      {/* ── BOTTOM CTA ── */}
      <section
        style={{
          padding: "64px 24px 60px",
          textAlign: "center",
        }}
      >
        <h2
          style={{
            fontSize: 20,
            fontWeight: 500,
            margin: "0 0 28px",
            color: "#111",
            letterSpacing: "-0.01em",
          }}
        >
          Ready to book your stay?
        </h2>

        <div
          style={{
            display: "flex",
            gap: 12,
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          {/* Call to Book */}
          <a
            href={`tel:${phone}`}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 8,
              padding: "13px 20px",
              borderRadius: 999,
              border: "1.5px solid #d0d0d0",
              backgroundColor: "#ffffff",
              color: "#111",
              fontSize: 13,
              fontWeight: 500,
              textDecoration: "none",
              whiteSpace: "nowrap",
              fontFamily: "inherit",
            }}
          >
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 13a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.6 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 9.91a16 16 0 0 0 6.29 6.29l.91-.91a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
            </svg>
            Call to Book
          </a>

          {/* WhatsApp */}
          <a
            href={`https://wa.me/${waPhone}`}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: "flex",
              alignItems: "center",
              gap: 8,
              padding: "13px 20px",
              borderRadius: 999,
              backgroundColor: "#8ba8c0",
              color: "#ffffff",
              fontSize: 13,
              fontWeight: 500,
              textDecoration: "none",
              whiteSpace: "nowrap",
              fontFamily: "inherit",
            }}
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z" />
            </svg>
            WhatsApp
          </a>
        </div>
      </section>
    </div>
  );
}
