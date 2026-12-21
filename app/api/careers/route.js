// Careers applications go to the HR team (hr@dfplgroup.com), never to the
// property-sales lead system.
//
// Delivery: set CAREERS_WEBHOOK_URL (e.g. a Google Apps Script, Zapier/Make
// hook, or an email service endpoint that mails hr@dfplgroup.com). The form
// data, including the resume file, is forwarded as multipart/form-data.
// Until it is set, the route answers 503 and the form shows an error, so a
// success message is never shown for an application that went nowhere.
export const runtime = "nodejs";

const MAX_RESUME = 5 * 1024 * 1024; // 5 MB
const RESUME_TYPES = [".pdf", ".doc", ".docx"];

export async function POST(req) {
  let form;
  try {
    form = await req.formData();
  } catch {
    return Response.json({ ok: false, error: "Invalid form data." }, { status: 400 });
  }

  const need = ["name", "email", "phone", "area"];
  if (need.some((k) => !String(form.get(k) || "").trim())) {
    return Response.json({ ok: false, error: "Please fill in all required fields." }, { status: 400 });
  }
  const resume = form.get("resume");
  if (!resume || typeof resume === "string" || !resume.size) {
    return Response.json({ ok: false, error: "Please attach your resume." }, { status: 400 });
  }
  const lower = (resume.name || "").toLowerCase();
  if (resume.size > MAX_RESUME || !RESUME_TYPES.some((x) => lower.endsWith(x))) {
    return Response.json({ ok: false, error: "Resume must be a PDF or Word file under 5 MB." }, { status: 400 });
  }

  const hook = process.env.CAREERS_WEBHOOK_URL;
  if (!hook) {
    return Response.json({ ok: false, error: "Applications cannot be delivered right now." }, { status: 503 });
  }

  form.set("to", "hr@dfplgroup.com");
  form.set("source", "SVAVASS careers");
  try {
    const r = await fetch(hook, { method: "POST", body: form });
    if (!r.ok) throw new Error(String(r.status));
  } catch {
    return Response.json({ ok: false, error: "Applications cannot be delivered right now." }, { status: 502 });
  }
  return Response.json({ ok: true });
}
