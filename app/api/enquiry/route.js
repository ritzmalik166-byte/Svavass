// Residential enquiries (call-back and private-visit requests) for the sales team.
// Set ENQUIRY_WEBHOOK_URL to the CRM / sheet / email endpoint that should receive
// them; the JSON body is forwarded as-is. Until it is set the route answers 503,
// so the form shows an error rather than a false success message.
export const runtime = "nodejs";

export async function POST(req) {
  let data;
  try {
    data = await req.json();
  } catch {
    return Response.json({ ok: false, error: "Invalid request." }, { status: 400 });
  }
  if (!String(data?.name || "").trim() || !/^[6-9]\d{9}$/.test(String(data?.mobile || ""))) {
    return Response.json({ ok: false, error: "Please fill in all required fields." }, { status: 400 });
  }
  const hook = process.env.ENQUIRY_WEBHOOK_URL;
  if (!hook) return Response.json({ ok: false, error: "Enquiries cannot be delivered right now." }, { status: 503 });
  try {
    const r = await fetch(hook, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...data, source: "SVAVASS website", receivedAt: new Date().toISOString() }),
    });
    if (!r.ok) throw new Error(String(r.status));
  } catch {
    return Response.json({ ok: false, error: "Enquiries cannot be delivered right now." }, { status: 502 });
  }
  return Response.json({ ok: true });
}
