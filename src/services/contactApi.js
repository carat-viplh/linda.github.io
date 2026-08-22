import { contact } from "../data/contact.js";

export async function submitContactForm(payload) {
  if (!contact.formEndpoint) {
    return {
      ok: false,
      message: "CHANNEL_OFFLINE — set formEndpoint in data/contact.js",
    };
  }

  const response = await fetch(contact.formEndpoint, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    throw new Error(`TRANSMISSION_FAILED: ${response.status}`);
  }

  return { ok: true, message: "PACKET_SENT // AWAITING_ACK" };
}
