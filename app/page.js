import { headers } from "next/headers";
import { Inter } from "next/font/google";
import { getClientData } from "../lib/getClientData";

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

export default async function Home() {
  const headersList = await headers();
  const host = headersList.get("host");
  const hostname = host.split(":")[0];
  const parts = hostname.split(".");
  const subdomain = parts.length > 1 ? parts[0] : null;
  const data = getClientData(subdomain);

  // ROOT DOMAIN → landing page
  if (!subdomain || subdomain === "localhost") {
    return (
      <div style={{ padding: 40 }}>
        <h1>Internl</h1>
        <p>Your Stay Management OS</p>
        <button>Download App</button>
      </div>
    );
  }

  // INVALID CLIENT
  if (!data) {
    return <div>Client not found</div>;
  }

  // CLIENT PAGE
  const phone = data.phone || "+919582956085";
  const waPhone = phone.replace("+", "");

  return (
    <div
      className={inter.className}
      style={{
        backgroundColor: "#ffffff",
        color: "#1a1a1a",
        margin: 0,
        padding: 0,
        minHeight: "100vh",
      }}
    >
      {/* ── RESPONSIVE STYLES ── */}
      <style>{`
        @media (min-width: 768px) {
          .stays-list {
            gap: 72px !important;
          }
          .stay-card {
            display: flex !important;
            flex-direction: row;
            align-items: center;
            gap: 52px;
          }
          .stay-card-even {
            flex-direction: row-reverse;
          }
          .stay-card-image {
            width: 52%;
            flex-shrink: 0;
            margin-bottom: 0 !important;
          }
          .stay-card-image img {
            aspect-ratio: unset !important;
            height: 340px;
          }
          .stay-card-text h3 {
            font-size: 22px !important;
            margin-bottom: 10px !important;
          }
          .stay-card-text p {
            font-size: 15px !important;
            line-height: 1.7 !important;
          }
        }

        /* Instagram strip */
        .ig-strip {
          display: flex;
          gap: 8px;
          overflow-x: auto;
          scroll-snap-type: x mandatory;
          -webkit-overflow-scrolling: touch;
          scrollbar-width: none;
          padding-bottom: 2px;
        }
        .ig-strip::-webkit-scrollbar { display: none; }
        .ig-thumb {
          flex-shrink: 0;
          width: 140px;
          height: 140px;
          border-radius: 10px;
          overflow: hidden;
          scroll-snap-align: start;
          background: #f0f0f0;
        }
        .ig-thumb img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
          transition: transform 0.3s ease;
        }
        .ig-thumb:hover img { transform: scale(1.05); }
      `}</style>

      {/* ── NAVBAR ── */}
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
        <div style={{ display: "flex", gap: 22, alignItems: "center" }}>
          {[
            { label: "Stays", href: "/stays" },
            { label: "FAQ", href: "#faq" },
            { label: "Contact", href: "#contact" },
          ].map(({ label, href }) => (
            <a
              key={label}
              href={href}
              style={{
                fontSize: 12,
                color: "#555",
                textDecoration: "none",
                letterSpacing: "0.05em",
                fontWeight: 400,
              }}
            >
              {label}
            </a>
          ))}
        </div>
      </nav>

      {/* ── HERO ── */}
      <section style={{ width: "100%", overflow: "hidden", lineHeight: 0 }}>
        <img
          src={data.heroImage}
          alt={`${data.name} hero`}
          style={{
            width: "100%",
            height: "70vh",
            objectFit: "cover",
            display: "block",
          }}
        />
      </section>

      {/* ── OUR PHILOSOPHY ── */}
      <section style={{ padding: "44px 24px 40px" }}>
        <p
          style={{
            fontSize: 10,
            letterSpacing: "0.16em",
            color: "#999",
            textTransform: "uppercase",
            marginBottom: 20,
            fontWeight: 500,
            margin: "0 0 20px",
          }}
        >
          Our Philosophy
        </p>
        <p
          style={{
            fontSize: 15,
            lineHeight: 1.75,
            color: "#1a1a1a",
            fontWeight: 400,
            margin: 0,
          }}
        >
          {data.philosophy}
        </p>
      </section>

      {/* ── STAYS ── */}
      <section style={{ padding: "4px 24px 56px" }}>
        {/* Section header */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "baseline",
            marginBottom: 28,
          }}
        >
          <h2
            style={{
              fontSize: 22,
              fontWeight: 500,
              margin: 0,
              letterSpacing: "-0.01em",
            }}
          >
            Stays
          </h2>
          <a
            href="/stays"
            style={{
              fontSize: 12,
              color: "#999",
              textDecoration: "none",
              letterSpacing: "0.04em",
            }}
          >
            View All
          </a>
        </div>

        {/* Stay cards */}
        <div className="stays-list" style={{ display: "flex", flexDirection: "column", gap: 40 }}>
          {data.stays.map((stay, i) => (
            <div key={i} className={`stay-card ${i % 2 !== 0 ? "stay-card-even" : ""}`}>
              {/* Image */}
              <div
                className="stay-card-image"
                style={{
                  borderRadius: 10,
                  overflow: "hidden",
                  marginBottom: 15,
                  backgroundColor: "#f5f5f5",
                }}
              >
                <img
                  src={stay.images?.[0]}
                  alt={stay.name}
                  style={{
                    width: "100%",
                    aspectRatio: "16/10",
                    objectFit: "cover",
                    display: "block",
                  }}
                />
              </div>
              {/* Text */}
              <div className="stay-card-text">
                <h3
                  style={{
                    fontSize: 16,
                    fontWeight: 500,
                    margin: "0 0 6px",
                    letterSpacing: "0.01em",
                    color: "#111",
                  }}
                >
                  {stay.name}
                </h3>
                <p
                  style={{
                    fontSize: 13,
                    color: "#777",
                    margin: 0,
                    lineHeight: 1.55,
                    fontWeight: 400,
                  }}
                >
                  {stay.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── GALLERY ── */}
      {data.gallery && data.gallery.length > 0 && (
        <section style={{ padding: "0 24px 56px" }}>
          <h2
            style={{
              fontSize: 22,
              fontWeight: 500,
              marginBottom: 20,
              letterSpacing: "-0.01em",
            }}
          >
            Gallery
          </h2>

          {/* ── Top block: img1 tall left (spans 2 rows) + img2/img3 stacked right ── */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "3fr 2fr",
              gridTemplateRows: "auto auto",
              gap: 8,
              marginBottom: 8,
            }}
          >
            {/* img1 — tall portrait, left, spans both rows */}
            <div
              style={{
                gridColumn: 1,
                gridRow: "1 / 3",
                borderRadius: 12,
                overflow: "hidden",
              }}
            >
              <img
                src={data.gallery[0]}
                alt="Gallery 1"
                style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
              />
            </div>

            {/* img2 — top right, 4:3 aspect ratio */}
            <div style={{ gridColumn: 2, gridRow: 1, borderRadius: 12, overflow: "hidden", aspectRatio: "4/3" }}>
              <img
                src={data.gallery[1]}
                alt="Gallery 2"
                style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
              />
            </div>

            {/* img3 — bottom right, 4:3 aspect ratio */}
            <div style={{ gridColumn: 2, gridRow: 2, borderRadius: 12, overflow: "hidden", aspectRatio: "4/3" }}>
              <img
                src={data.gallery[2]}
                alt="Gallery 3"
                style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
              />
            </div>
          </div>

          {/* ── Bottom block: img4 small left + img5 wide right ── */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "2fr 3fr",
              gridTemplateRows: "clamp(160px, 32vw, 280px)",
              gap: 8,
            }}
          >
            {/* img4 — smaller left */}
            <div style={{ borderRadius: 12, overflow: "hidden" }}>
              <img
                src={data.gallery[3]}
                alt="Gallery 4"
                style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
              />
            </div>

            {/* img5 — wider right */}
            <div style={{ borderRadius: 12, overflow: "hidden" }}>
              <img
                src={data.gallery[4]}
                alt="Gallery 5"
                style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
              />
            </div>
          </div>
        </section>
      )}

      {/* ── MOMENTS FROM HERE (Instagram) ── */}
      {data.instagram && (
        <section style={{ padding: "0 0 52px" }}>
          {/* Header */}
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "baseline",
              padding: "0 24px",
              marginBottom: 16,
            }}
          >
            <h2 style={{ fontSize: 22, fontWeight: 500, margin: 0, letterSpacing: "-0.01em" }}>
              Moments from here
            </h2>
            <a
              href={data.instagram}
              target="_blank"
              rel="noopener noreferrer"
              style={{ fontSize: 12, color: "#999", textDecoration: "none", letterSpacing: "0.04em" }}
            >
              View All
            </a>
          </div>

          {/* Scrollable thumbnail strip — full bleed, padding on first/last via scroll padding */}
          <div className="ig-strip" style={{ paddingLeft: 24, paddingRight: 24 }}>
            {(data.instagramThumbnails || []).map((src, i) => (
              <a
                key={i}
                href={data.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="ig-thumb"
              >
                <img src={src} alt={`Moment ${i + 1}`} />
              </a>
            ))}
          </div>

          {/* Follow CTA */}
          <div style={{ padding: "20px 24px 0", textAlign: "center" }}>
            <a
              href={data.instagram}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                padding: "11px 22px",
                borderRadius: 999,
                border: "1.5px solid #d0d0d0",
                backgroundColor: "#fff",
                color: "#1a1a1a",
                fontSize: 13,
                fontWeight: 500,
                textDecoration: "none",
                letterSpacing: "0.01em",
              }}
            >
              {/* Instagram icon */}
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
                <circle cx="12" cy="12" r="4"/>
                <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" stroke="none"/>
              </svg>
              Follow on Instagram
            </a>
          </div>
        </section>
      )}

      {/* ── PLAN YOUR ESCAPE (CTA) ── */}
      <section
        style={{
          padding: "56px 24px 64px",
          textAlign: "center",
          backgroundColor: "#ffffff",
        }}
      >
        <h2
          style={{
            fontSize: 22,
            fontWeight: 500,
            letterSpacing: "-0.01em",
            lineHeight: 1.25,
            margin: "0 0 32px",
            color: "#1a1a1a",
          }}
        >
          Plan your escape
        </h2>

        {/* Two buttons side by side */}
        <div
          style={{
            display: "flex",
            flexDirection: "row",
            gap: 12,
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          {/* Call to Book — filled muted steel-blue pill */}
          <a
            href={`tel:${phone}`}
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 8,
              padding: "13px 22px",
              borderRadius: 999,
              border: "none",
              backgroundColor: "#8ba8c0",
              color: "#ffffff",
              fontSize: 14,
              fontWeight: 500,
              textDecoration: "none",
              letterSpacing: "0.01em",
              fontFamily: "inherit",
              whiteSpace: "nowrap",
            }}
          >
            {/* Phone handset icon */}
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 13a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.6 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 9.91a16 16 0 0 0 6.29 6.29l.91-.91a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
            </svg>
            Call to Book
          </a>

          {/* WhatsApp — outlined pill */}
          <a
            href={`https://wa.me/${waPhone}`}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 8,
              padding: "13px 22px",
              borderRadius: 999,
              border: "1.5px solid #d0d0d0",
              backgroundColor: "transparent",
              color: "#1a1a1a",
              fontSize: 14,
              fontWeight: 500,
              textDecoration: "none",
              letterSpacing: "0.01em",
              fontFamily: "inherit",
              whiteSpace: "nowrap",
            }}
          >
            {/* WhatsApp icon */}
            <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z" />
            </svg>
            WhatsApp
          </a>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer
        id="contact"
        style={{
          backgroundColor: "#111111",
          color: "#e0e0e0",
          padding: "44px 24px 40px",
        }}
      >
        <h3
          style={{
            fontSize: 12,
            fontWeight: 700,
            letterSpacing: "0.18em",
            textTransform: "uppercase",
            color: "#ffffff",
            margin: "0 0 16px",
          }}
        >
          {data.name} STAY
        </h3>
        <p
          style={{
            fontSize: 13,
            color: "#888",
            margin: "0 0 4px",
            lineHeight: 1.65,
            fontWeight: 400,
          }}
        >
          {data.address}
        </p>
        <p
          style={{
            fontSize: 13,
            color: "#888",
            margin: "0 0 32px",
            lineHeight: 1.65,
            fontWeight: 400,
          }}
        >
          {data.email}
        </p>
        <p
          style={{
            fontSize: 11,
            color: "#444",
            margin: 0,
            letterSpacing: "0.02em",
          }}
        >
          Made with ♥ by Internl
        </p>
      </footer>
    </div>
  );
}
