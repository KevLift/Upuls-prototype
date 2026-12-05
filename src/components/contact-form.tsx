"use client";

import { useRef, useState } from "react";
import { ChevronDown } from "lucide-react";
import { serviceOptions, validateEnquiry, type Enquiry, type EnquiryErrors } from "@/lib/enquiry";

const initial: Enquiry = { name: "", email: "", phone: "", date: "", service: "", message: "", consent: false, website: "" };

export function ContactForm({ configured, minimumDate, initialService }: { configured: boolean; minimumDate: string; initialService: string }) {
  const [values, setValues] = useState<Enquiry>({ ...initial, service: initialService });
  const [errors, setErrors] = useState<EnquiryErrors>({});
  const [pending, setPending] = useState(false);
  const [status, setStatus] = useState("");
  const [success, setSuccess] = useState(false);
  const form = useRef<HTMLFormElement>(null);
  const statusRef = useRef<HTMLDivElement>(null);

  function update(key: keyof Enquiry, value: string | boolean) {
    setValues(v => ({ ...v, [key]: value }));
    setErrors(e => ({ ...e, [key]: undefined }));
    setStatus("");
    setSuccess(false);
  }

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    if (pending) return;
    const nextErrors = validateEnquiry(values);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) {
      const first = Object.keys(nextErrors)[0];
      form.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }
    if (!configured) {
      setStatus("This is a demonstration. Your enquiry has not been sent or stored. Direct contact details and online enquiries will become available after the owner confirms them.");
      requestAnimationFrame(() => statusRef.current?.focus());
      return;
    }
    setPending(true); setStatus("");
    try {
      const response = await fetch("/api/consultation", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(values), signal: AbortSignal.timeout(20000) });
      const result = await response.json();
      if (!response.ok) {
        if (result.errors) setErrors(result.errors);
        setStatus(result.message ?? "The enquiry could not be delivered. Your entries are still here; please try again later.");
      } else {
        setSuccess(true); setStatus("Your enquiry has been received by our enquiry service. Your requested date is a preference; an appointment is only confirmed after a personal reply.");
        setValues(initial);
      }
    } catch {
      setStatus("We could not confirm delivery. Your entries are still here. Please try again later; if the connection failed after sending, the owner may already have received your enquiry.");
    } finally {
      setPending(false);
      requestAnimationFrame(() => statusRef.current?.focus());
    }
  }

  const fieldProps = (name: keyof Enquiry) => ({ id: name, name, "aria-invalid": Boolean(errors[name]), "aria-describedby": errors[name] ? `${name}-error` : undefined });
  const error = (name: keyof Enquiry) => errors[name] ? <span id={`${name}-error`} className="field-error">{errors[name]}</span> : null;

  return <form ref={form} onSubmit={submit} noValidate className="contact-form" aria-label="Consultation enquiry" aria-busy={pending}>
    <div className="form-introduction">{!configured && <span className="demo-label">DEMONSTRATION · ENQUIRIES ARE NOT SENT</span>}<h2>A personal enquiry.</h2><p>{configured ? "Share a little about what you have in mind. A preferred date is a request, rather than a confirmed appointment." : "Explore the consultation form below. No details are sent or stored in this preview. Collection categories are provisional."}</p></div>
    <div className="form-grid">
      <div className="form-field"><label htmlFor="name">Full name <span>(required)</span></label><input {...fieldProps("name")} autoComplete="name" value={values.name} maxLength={120} onChange={e => update("name", e.target.value)} placeholder="Your full name" required />{error("name")}</div>
      <div className="form-field"><label htmlFor="email">Email address <span>(required)</span></label><input {...fieldProps("email")} type="email" autoComplete="email" value={values.email} maxLength={254} onChange={e => update("email", e.target.value)} placeholder="you@example.com" required />{error("email")}</div>
      <div className="form-field"><label htmlFor="phone">Telephone <span>(optional)</span></label><input {...fieldProps("phone")} type="tel" autoComplete="tel" value={values.phone} maxLength={30} onChange={e => update("phone", e.target.value)} placeholder="Including your country code" />{error("phone")}</div>
      <div className="form-field"><label htmlFor="date">Preferred date <span>(optional)</span></label><input {...fieldProps("date")} type="date" min={minimumDate} value={values.date} onChange={e => update("date", e.target.value)} />{error("date")}</div>
      <div className="form-field form-field--wide"><label htmlFor="service">Your interest <span>(required)</span></label><div className="select-wrap"><select {...fieldProps("service")} value={values.service} onChange={e => update("service", e.target.value)} required>{serviceOptions.map(option => <option value={option.value} key={option.value}>{option.label}</option>)}</select><ChevronDown size={15} strokeWidth={1} /></div>{error("service")}</div>
      <div className="form-field form-field--wide"><label htmlFor="message">A little about your enquiry <span>(optional)</span></label><textarea {...fieldProps("message")} value={values.message} maxLength={3000} onChange={e => update("message", e.target.value)} placeholder="An occasion, a style you have in mind, or a question for the tailor…" rows={5} />{error("message")}</div>
    </div>
    <div className="form-honeypot" aria-hidden="true"><label htmlFor="website">Leave this field empty</label><input id="website" name="website" tabIndex={-1} autoComplete="off" value={values.website} onChange={e => update("website", e.target.value)} /></div>
    <label className="form-consent"><input {...fieldProps("consent")} type="checkbox" checked={values.consent} onChange={e => update("consent", e.target.checked)} required /><span>I agree to my details being used to respond to this enquiry. No payment or confirmed booking is made through this form.</span></label>{error("consent")}
    <button className="button button--dark" type="submit" disabled={pending}>{pending ? "SENDING YOUR ENQUIRY…" : configured ? "SEND CONSULTATION ENQUIRY" : "REVIEW DEMONSTRATION ENQUIRY"}</button>
    <p className="form-submit-note">{configured ? "Your details are used only to handle this enquiry." : "Demonstration only. Please do not enter sensitive personal information."}</p>
    {status && <div ref={statusRef} tabIndex={-1} role={success ? "status" : "alert"} className={`form-status ${success ? "form-status--success" : ""}`}>{status}</div>}
  </form>;
}
