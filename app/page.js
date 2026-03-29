import { headers } from "next/headers";
import { getClientData } from "../lib/getClientData";

export default async function Home() {
  const headersList = await headers();
  const host = headersList.get("host"); // nike.localhost:3000

  const hostname = host.split(":")[0]; // nike.localhost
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
  return (
    <div style={{ padding: 40 }}>
      <h1>{data.name}</h1>
      <p>{data.heroTitle}</p>
      <a href="/stays">View Stays</a>
    </div>
  );
}