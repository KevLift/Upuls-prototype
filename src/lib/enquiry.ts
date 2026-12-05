export type Enquiry = {
  name: string;
  email: string;
  phone: string;
  date: string;
  service: string;
  message: string;
  consent: boolean;
  website: string;
};
export type EnquiryErrors = Partial<Record<keyof Enquiry, string>>;
export const serviceOptions = [
  { value: "", label: "Please select" },
  { value: "ceremonial", label: "Ceremonial — occasion dressing" },
  { value: "classic", label: "Classic — everyday tailoring" },
  { value: "signature", label: "Signature — a personal commission" },
  { value: "guidance", label: "I would appreciate some guidance" },
];

export function todayInSriLanka(): string {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Colombo", year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date());
}

export function validateEnquiry(value: Enquiry): EnquiryErrors {
  const errors: EnquiryErrors = {};
  if (value.name.trim().length < 2 || value.name.length > 120) errors.name = "Please enter your full name (2–120 characters).";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.email.trim()) || value.email.length > 254) errors.email = "Please enter a valid email address.";
  if (value.phone && (!/^[+()\d\s.-]{7,30}$/.test(value.phone) || value.phone.replace(/\D/g, "").length < 7)) errors.phone = "Please enter a valid telephone number.";
  if (value.date && (!/^\d{4}-\d{2}-\d{2}$/.test(value.date) || Number.isNaN(Date.parse(value.date)) || new Date(value.date).toISOString().slice(0, 10) !== value.date || value.date < todayInSriLanka())) errors.date = "Please choose today or a future date.";
  if (!serviceOptions.some(s => s.value && s.value === value.service)) errors.service = "Please choose a service or ask us for guidance.";
  if (value.message.length > 3000) errors.message = "Please keep your message within 3,000 characters.";
  if (!value.consent) errors.consent = "Please agree to the use of your details for this enquiry.";
  return errors;
}
