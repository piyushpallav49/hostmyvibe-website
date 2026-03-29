import { headers } from "next/headers";
import { getClientData } from "../../lib/getClientData";

export default async function Stays() {
  const headersList =await headers();
  const host = headersList.get("host");

  const hostname = host.split(":")[0];
  const parts = hostname.split(".");
  const subdomain = parts.length > 1 ? parts[0] : null;

  const data = getClientData(subdomain);

  if (!data) {
    return <div>No stays found</div>;
  }

  return (
    <div style={{ padding: 40 }}>
      <h1>{data.name} - Stays</h1>

      {data.stays.map((stay, i) => (
        <div key={i} style={{ marginBottom: 20 }}>
          <h2>{stay.name}</h2>
          <p>₹{stay.price}</p>
        </div>
      ))}
    </div>
  );
}