import clients from "../data/clients.json";

export function getClientData(subdomain) {
  return clients[subdomain] || null;
}