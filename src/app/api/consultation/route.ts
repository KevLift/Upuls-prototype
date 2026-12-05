import { NextRequest, NextResponse } from "next/server";
import { validateEnquiry, type Enquiry } from "@/lib/enquiry";

export async function POST(request: NextRequest) {
  const origin = request.headers.get("origin");
  if (origin && origin !== request.nextUrl.origin) return NextResponse.json({ message: "Please submit your enquiry from this website." }, { status: 403 });
  if (!request.headers.get("content-type")?.includes("application/json")) return NextResponse.json({ message: "Please submit a valid enquiry." }, { status: 415 });
  if (Number(request.headers.get("content-length") ?? 0) > 20000) return NextResponse.json({ message: "This enquiry is too long." }, { status: 413 });
  let raw: unknown;
  try {
    const text = await request.text();
    if (text.length > 20000) return NextResponse.json({ message: "This enquiry is too long." }, { status: 413 });
    raw = JSON.parse(text);
  } catch { return NextResponse.json({ message: "Please submit a valid enquiry." }, { status: 400 }); }
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) return NextResponse.json({ message: "Please submit a valid enquiry." }, { status: 400 });
  const input = raw as Record<string, unknown>;
  if (["name", "email", "phone", "date", "service", "message", "website"].some(key => typeof input[key] !== "string") || typeof input.consent !== "boolean") return NextResponse.json({ message: "Please complete the enquiry fields correctly." }, { status: 400 });
  const values = input as unknown as Enquiry;
  if (values.website) return NextResponse.json({ message: "This enquiry could not be accepted." }, { status: 400 });
  const errors = validateEnquiry(values);
  if (Object.keys(errors).length) return NextResponse.json({ errors, message: "Please check the highlighted fields." }, { status: 422 });
  const endpoint = process.env.CONSULTATION_WEBHOOK_URL;
  if (!endpoint) return NextResponse.json({ message: "This form is a demonstration. Your enquiry has not been sent or stored." }, { status: 503 });
  try {
    const url = new URL(endpoint);
    if (url.protocol !== "https:") throw new Error("HTTPS is required");
    const response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json", ...(process.env.CONSULTATION_WEBHOOK_TOKEN ? { Authorization: `Bearer ${process.env.CONSULTATION_WEBHOOK_TOKEN}` } : {}) },
      body: JSON.stringify({ name: values.name.trim(), email: values.email.trim(), phone: values.phone.trim(), preferredDate: values.date || null, service: values.service, message: values.message.trim(), consent: true, source: "Upul’s International website", receivedAt: new Date().toISOString() }),
      signal: AbortSignal.timeout(15000),
      redirect: "error",
    });
    if (!response.ok) throw new Error("Delivery rejected");
    return NextResponse.json({ delivered: true });
  } catch {
    return NextResponse.json({ message: "We could not confirm delivery to the enquiry service. Your entries remain in the form. Please try again later." }, { status: 502 });
  }
}
