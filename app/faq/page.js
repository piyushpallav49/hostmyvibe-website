import { headers } from "next/headers";
import { Inter } from "next/font/google";
import { getClientData } from "../../lib/getClientData";

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

/* ── Amenity icon map ── */
function AmenityIcon({ icon }) {
  const props = { width: 22, height: 22, viewBox: "0 0 24 24", fill: "none", stroke: "#555", strokeWidth: 1.8, strokeLinecap: "round", strokeLinejoin: "round" };
  switch (icon) {
    case "wifi":
      return <svg {...props}><path d="M5 12.55a11 11 0 0 1 14.08 0"/><path d="M1.42 9a16 16 0 0 1 21.16 0"/><path d="M8.53 16.11a6 6 0 0 1 6.95 0"/><circle cx="12" cy="20" r="1" fill="#555" stroke="none"/></svg>;
    case "meals":
      return <svg {...props}><line x1="18" y1="2" x2="18" y2="12"/><path d="M14 2v4a4 4 0 0 0 8 0V2"/><line x1="6" y1="2" x2="6" y2="8"/><path d="M6 8a4 4 0 0 1-4 4h8a4 4 0 0 1-4-4z"/><line x1="6" y1="12" x2="6" y2="22"/></svg>;
    case "hotwater":
      return <svg {...props}><path d="M14 14.76V3.5a2.5 2.5 0 0 0-5 0V14.76"/><path d="M8.71 14.76a6 6 0 1 0 6.58 0"/></svg>;
    case "ac":
      return <svg {...props}><line x1="12" y1="2" x2="12" y2="6"/><line x1="12" y1="18" x2="12" y2="22"/><line x1="4.93" y1="4.93" x2="7.76" y2="7.76"/><line x1="16.24" y1="16.24" x2="19.07" y2="19.07"/><line x1="2" y1="12" x2="6" y2="12"/><line x1="18" y1="12" x2="22" y2="12"/><line x1="4.93" y1="19.07" x2="7.76" y2="16.24"/><line x1="16.24" y1="7.76" x2="19.07" y2="4.93"/></svg>;
    case "minibar":
      return <svg {...props}><path d="M8 22H6a2 2 0 0 1-2-2V7l3-5h10l3 5v13a2 2 0 0 1-2 2h-2"/><line x1="6" y1="7" x2="18" y2="7"/><path d="M12 22v-6"/><path d="M9 12h6"/></svg>;
    case "espresso":
      return <svg {...props}><path d="M18 8h1a4 4 0 0 1 0 8h-1"/><path d="M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8z"/><line x1="6" y1="1" x2="6" y2="4"/><line x1="10" y1="1" x2="10" y2="4"/><line x1="14" y1="1" x2="14" y2="4"/></svg>;
    default:
      return null;
  }
}

/* ── Listing platform icon map ── */
function PlatformIcon({ icon }) {
  switch (icon) {
    case "airbnb":
      return (
        <div style={{ width: 36, height: 36, borderRadius: 10, backgroundColor: "#fff0f0", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="#FF5A5F">
            <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm0 4.5c1.034 0 1.875.84 1.875 1.875S13.034 8.25 12 8.25 10.125 7.41 10.125 6.375 10.966 4.5 12 4.5zm5.765 12.574c-.22.33-.515.59-.862.756-.348.165-.73.245-1.122.232-.963-.032-1.88-.493-2.67-1.348-.29.308-.598.59-.922.84-.627.477-1.305.76-2.002.84a2.85 2.85 0 0 1-.308.017c-.734 0-1.43-.254-1.97-.73-.583-.514-.917-1.24-.917-2.015 0-.406.086-.8.254-1.168.155-.34.376-.65.652-.913L12 9.938l4.112 3.846c.276.264.497.574.652.913.168.368.254.762.254 1.168 0 .436-.1.854-.29 1.21z"/>
          </svg>
        </div>
      );
    case "instagram":
      return (
        <div style={{ width: 36, height: 36, borderRadius: 10, backgroundColor: "#fdf0f8", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#C13584" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
            <circle cx="12" cy="12" r="4"/>
            <circle cx="17.5" cy="6.5" r="0.5" fill="#C13584" stroke="none"/>
          </svg>
        </div>
      );
    case "tripadvisor":
      return (
        <div style={{ width: 36, height: 36, borderRadius: 10, backgroundColor: "#f0faf0", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="#34E0A1">
            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-3 13.5c-1.38 0-2.5-1.12-2.5-2.5S7.62 10.5 9 10.5s2.5 1.12 2.5 2.5S10.38 15.5 9 15.5zm6 0c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5zM5.5 9c1.17-1.28 2.83-2 4.5-2 .9 0 1.77.2 2.55.56L12 8l-.45-.44C12.33 7.2 13.1 7 13.9 7c1.67 0 3.33.72 4.5 2H5.5z"/>
          </svg>
        </div>
      );
    case "booking":
      return (
        <div style={{ width: 36, height: 36, borderRadius: 10, backgroundColor: "#f0f4ff", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="#003580">
            <rect x="3" y="3" width="18" height="18" rx="3" fill="#003580"/>
            <text x="6.5" y="16" fontSize="11" fill="white" fontWeight="bold" fontFamily="Arial">B.</text>
          </svg>
        </div>
      );
    default:
      return <div style={{ width: 36, height: 36, borderRadius: 10, backgroundColor: "#f0f0f0" }} />;
  }
}

export default async function FAQ() {
  const headersList = await headers();
  const host = headersList.get("host");
  const hostname = host.split(":")[0];
  const parts = hostname.split(".");
  const subdomain = parts.length > 1 ? parts[0] : null;
  const data = getClientData(subdomain);

  if (!data) return <div>Client not found</div>;

  const faq = data.faq || {};
  const phone = data.phone || "+919582956085";
  const waPhone = phone.replace("+", "");

  const mapSrc = `https://www.openstreetmap.org/export/embed.html?bbox=${faq.mapLon - 0.04}%2C${faq.mapLat - 0.025}%2C${faq.mapLon + 0.04}%2C${faq.mapLat + 0.025}&layer=mapnik&marker=${faq.mapLat}%2C${faq.mapLon}`;

  return (
    <div
      className={inter.className}
      style={{ backgroundColor: "#fff", color: "#1a1a1a", minHeight: "100vh", margin: 0, padding: 0 }}
    >
      {/* ── NAV ── */}
      <nav style={{
        position: "sticky", top: 0, zIndex: 100,
        display: "flex", justifyContent: "space-between", alignItems: "center",
        padding: "18px 24px",
        backgroundColor: "rgba(255,255,255,0.95)",
        backdropFilter: "blur(12px)", WebkitBackdropFilter: "blur(12px)",
        borderBottom: "1px solid #efefef",
      }}>
        <a href="/" style={{ display: "flex", alignItems: "center", color: "#1a1a1a", textDecoration: "none" }}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M19 12H5"/><polyline points="12 19 5 12 12 5"/>
          </svg>
        </a>
        <span style={{ fontWeight: 700, letterSpacing: "0.20em", fontSize: 14, textTransform: "uppercase", color: "#111" }}>
          {data.name}
        </span>
        <div style={{ width: 20 }} />
      </nav>

      {/* ── PAGE HEADER ── */}
      <header style={{ padding: "36px 24px 32px" }}>
        <h1 style={{ fontSize: 32, fontWeight: 600, margin: "0 0 12px", letterSpacing: "-0.02em", lineHeight: 1.15, color: "#111" }}>
          Essential Guide
        </h1>
        <p style={{ fontSize: 14, color: "#777", lineHeight: 1.7, margin: 0 }}>
          Everything you need for a seamless stay at the retreat.
        </p>
      </header>

      <main style={{ padding: "0 24px" }}>

        {/* ── HOW TO BOOK ── */}
        <section style={{ marginBottom: 44 }}>
          <h2 style={{ fontSize: 20, fontWeight: 600, margin: "0 0 18px", letterSpacing: "-0.01em", color: "#111" }}>
            How to Book
          </h2>
          <div style={{ border: "1px solid #e8e8e8", borderRadius: 14, padding: "20px 20px 22px" }}>
            <p style={{ fontSize: 13, color: "#555", lineHeight: 1.7, margin: "0 0 20px" }}>
              {faq.bookingNote || "For the best rates and instant confirmation, we recommend reaching out directly via WhatsApp or a quick phone call."}
            </p>
            <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
              <a href={`tel:${phone}`} style={{
                display: "flex", alignItems: "center", gap: 7,
                padding: "11px 18px", borderRadius: 999,
                border: "1.5px solid #d0d0d0", backgroundColor: "#fff", color: "#111",
                fontSize: 13, fontWeight: 500, textDecoration: "none", fontFamily: "inherit",
              }}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 13a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.6 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 9.91a16 16 0 0 0 6.29 6.29l.91-.91a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/>
                </svg>
                Call Now
              </a>
              <a href={`https://wa.me/${waPhone}`} target="_blank" rel="noopener noreferrer" style={{
                display: "flex", alignItems: "center", gap: 7,
                padding: "11px 18px", borderRadius: 999,
                backgroundColor: "#8ba8c0", border: "none", color: "#fff",
                fontSize: 13, fontWeight: 500, textDecoration: "none", fontFamily: "inherit",
              }}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z"/>
                </svg>
                WhatsApp Us
              </a>
            </div>
          </div>
        </section>

        {/* ── HOW TO REACH US ── */}
        <section style={{ marginBottom: 44 }}>
          <h2 style={{ fontSize: 20, fontWeight: 600, margin: "0 0 14px", letterSpacing: "-0.01em", color: "#111" }}>
            How to Reach Us
          </h2>
          <p style={{ fontSize: 13, color: "#555", lineHeight: 1.7, margin: "0 0 18px" }}>
            {faq.locationNote || "We are located 45 minutes from the main airport. A private winding road leads you through the cedar forest directly to our gates."}
          </p>

          {/* Map */}
          {faq.mapLat && (
            <div style={{ borderRadius: 12, overflow: "hidden", border: "1px solid #e8e8e8", marginBottom: 12 }}>
              <iframe
                src={mapSrc}
                width="100%"
                height="220"
                frameBorder="0"
                scrolling="no"
                style={{ display: "block", border: "none" }}
                title="Location map"
              />
            </div>
          )}

          {/* Open in Google Maps */}
          {faq.googleMapsUrl && (
            <a href={faq.googleMapsUrl} target="_blank" rel="noopener noreferrer"
              style={{ display: "inline-flex", alignItems: "center", gap: 6, fontSize: 13, color: "#4285F4", textDecoration: "none", fontWeight: 500 }}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
              </svg>
              Open in Google Maps
            </a>
          )}
        </section>

        {/* ── AMENITIES ── */}
        {faq.amenities?.length > 0 && (
          <section style={{ marginBottom: 44 }}>
            <h2 style={{ fontSize: 20, fontWeight: 600, margin: "0 0 18px", letterSpacing: "-0.01em", color: "#111" }}>
              Amenities
            </h2>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 10 }}>
              {faq.amenities.map((a, i) => (
                <div key={i} style={{
                  backgroundColor: "#f8f8f8", borderRadius: 12,
                  padding: "16px 10px", display: "flex", flexDirection: "column",
                  alignItems: "center", gap: 8, textAlign: "center",
                }}>
                  <AmenityIcon icon={a.icon} />
                  <span style={{ fontSize: 11, color: "#555", fontWeight: 500, lineHeight: 1.3 }}>
                    {a.label}
                  </span>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* ── THINGS TO DO ── */}
        {faq.thingsToDo?.length > 0 && (
          <section style={{ marginBottom: 44 }}>
            <h2 style={{ fontSize: 20, fontWeight: 600, margin: "0 0 18px", letterSpacing: "-0.01em", color: "#111" }}>
              Things to Do
            </h2>
            <div style={{ display: "flex", flexDirection: "column" }}>
              {faq.thingsToDo.map((item, i) => (
                <div key={i} style={{
                  display: "flex", gap: 14, alignItems: "flex-start",
                  padding: "16px 0",
                  borderBottom: i < faq.thingsToDo.length - 1 ? "1px solid #f0f0f0" : "none",
                }}>
                  <img src={item.image} alt={item.title} style={{
                    width: 68, height: 68, borderRadius: 10,
                    objectFit: "cover", flexShrink: 0, backgroundColor: "#f0f0f0",
                  }} />
                  <div style={{ flex: 1 }}>
                    <h3 style={{ fontSize: 14, fontWeight: 600, margin: "0 0 5px", color: "#111" }}>
                      {item.title}
                    </h3>
                    <p style={{ fontSize: 12, color: "#777", margin: 0, lineHeight: 1.6 }}>
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* ── FIND US AT ── */}
        {faq.listingLinks?.length > 0 && (
          <section style={{ marginBottom: 56 }}>
            <h2 style={{ fontSize: 20, fontWeight: 600, margin: "0 0 6px", letterSpacing: "-0.01em", color: "#111" }}>
              Are there any links where I can find you?
            </h2>
            <p style={{ fontSize: 13, color: "#777", margin: "0 0 20px" }}>
              Yes, you can find us at the following places
            </p>
            <div style={{ display: "flex", flexDirection: "column" }}>
              {faq.listingLinks.map((link, i) => (
                <a key={i} href={link.url} target="_blank" rel="noopener noreferrer" style={{
                  display: "flex", alignItems: "center", gap: 14,
                  padding: "16px 0", textDecoration: "none", color: "#111",
                  borderBottom: "1px solid #f0f0f0",
                }}>
                  <PlatformIcon icon={link.icon} />
                  <span style={{ flex: 1, fontSize: 14, fontWeight: 500 }}>{link.name}</span>
                  {/* External link icon */}
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#bbb" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>
                    <polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/>
                  </svg>
                </a>
              ))}
            </div>
          </section>
        )}

      </main>

      {/* ── STILL HAVE QUESTIONS CTA ── */}
      <section style={{
        margin: "0 24px 48px",
        backgroundColor: "#f5f5f5", borderRadius: 16,
        padding: "36px 24px", textAlign: "center",
      }}>
        <h2 style={{ fontSize: 18, fontWeight: 600, margin: "0 0 8px", color: "#111", letterSpacing: "-0.01em" }}>
          Still have questions?
        </h2>
        <p style={{ fontSize: 13, color: "#777", margin: "0 0 24px", lineHeight: 1.6 }}>
          Call or WhatsApp us to clear any additional questions you might have.
        </p>
        <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
          <a href={`tel:${phone}`} style={{
            display: "flex", alignItems: "center", gap: 8,
            padding: "12px 20px", borderRadius: 999,
            border: "1.5px solid #d0d0d0", backgroundColor: "#fff", color: "#111",
            fontSize: 13, fontWeight: 500, textDecoration: "none", fontFamily: "inherit",
          }}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 13a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.6 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 9.91a16 16 0 0 0 6.29 6.29l.91-.91a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/>
            </svg>
            Call Us
          </a>
          <a href={`https://wa.me/${waPhone}`} target="_blank" rel="noopener noreferrer" style={{
            display: "flex", alignItems: "center", gap: 8,
            padding: "12px 20px", borderRadius: 999,
            backgroundColor: "#8ba8c0", border: "none", color: "#fff",
            fontSize: 13, fontWeight: 500, textDecoration: "none", fontFamily: "inherit",
          }}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z"/>
            </svg>
            WhatsApp
          </a>
        </div>
      </section>

    </div>
  );
}
