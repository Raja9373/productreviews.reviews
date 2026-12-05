"use client";

import { useState } from "react";
import { CheckCircle2, Send } from "lucide-react";

const INQUIRY_TYPES = [
  "Software Submission / Correction",
  "Advertising & Partnerships",
  "General Support",
] as const;

type InquiryType = (typeof INQUIRY_TYPES)[number];

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [inquiryType, setInquiryType] = useState<InquiryType>(
    "Software Submission / Correction"
  );
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedRecord, setSubmittedRecord] = useState<{
    name: string;
    email: string;
    inquiryType: InquiryType;
  } | null>(null);

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (name.trim().length < 2) {
      nextErrors.name = "Please enter your full name (at least 2 characters).";
    }
    if (!EMAIL_PATTERN.test(email.trim())) {
      nextErrors.email = "Please enter a valid email address.";
    }
    if (message.trim().length < 15) {
      nextErrors.message =
        "Please share at least 15 characters describing your inquiry.";
    }
    return nextErrors;
  };

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    setSubmittedRecord({
      name: name.trim(),
      email: email.trim(),
      inquiryType,
    });
    setName("");
    setEmail("");
    setMessage("");
  };

  if (submittedRecord) {
    return (
      <div
        role="status"
        className="border border-emerald-200 bg-emerald-50/60 p-6 sm:p-8"
      >
        <div className="flex items-start gap-3">
          <CheckCircle2
            aria-hidden="true"
            className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700"
          />
          <div>
            <h2 className="font-serif text-xl font-semibold text-zinc-950">
              Inquiry Received
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-zinc-700">
              Thank you, <span className="font-medium">{submittedRecord.name}</span>.
              Your <span className="font-medium">{submittedRecord.inquiryType}</span>{" "}
              message has been logged for editorial review. We respond to{" "}
              <span className="font-mono text-xs text-zinc-900">
                {submittedRecord.email}
              </span>{" "}
              within 24–48 business hours.
            </p>
            <button
              type="button"
              onClick={() => setSubmittedRecord(null)}
              className="mt-5 cursor-pointer border border-zinc-900 bg-white px-4 py-2 text-xs font-semibold text-zinc-900 transition-colors hover:bg-zinc-900 hover:text-white"
            >
              Send another inquiry
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="space-y-5 border border-zinc-200 bg-white p-6 sm:p-8"
    >
      <div>
        <label
          htmlFor="contact-name"
          className="block font-mono text-xs font-semibold uppercase tracking-wider text-zinc-700"
        >
          Your Name
        </label>
        <input
          id="contact-name"
          type="text"
          value={name}
          onChange={(event) => {
            setName(event.target.value);
            if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
          }}
          placeholder="Alex Rivera"
          aria-invalid={Boolean(errors.name)}
          className="mt-2 w-full border border-zinc-300 bg-[#FAF9F6] px-3.5 py-2.5 text-sm text-zinc-950 placeholder:text-zinc-400 focus:border-blue-700 focus:bg-white focus:outline-none"
        />
        {errors.name && (
          <p className="mt-1.5 text-xs font-medium text-red-700">{errors.name}</p>
        )}
      </div>

      <div>
        <label
          htmlFor="contact-email"
          className="block font-mono text-xs font-semibold uppercase tracking-wider text-zinc-700"
        >
          Email Address
        </label>
        <input
          id="contact-email"
          type="email"
          value={email}
          onChange={(event) => {
            setEmail(event.target.value);
            if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
          }}
          placeholder="you@company.com"
          aria-invalid={Boolean(errors.email)}
          className="mt-2 w-full border border-zinc-300 bg-[#FAF9F6] px-3.5 py-2.5 text-sm text-zinc-950 placeholder:text-zinc-400 focus:border-blue-700 focus:bg-white focus:outline-none"
        />
        {errors.email && (
          <p className="mt-1.5 text-xs font-medium text-red-700">{errors.email}</p>
        )}
      </div>

      <div>
        <label
          htmlFor="contact-inquiry-type"
          className="block font-mono text-xs font-semibold uppercase tracking-wider text-zinc-700"
        >
          Inquiry Type
        </label>
        <select
          id="contact-inquiry-type"
          value={inquiryType}
          onChange={(event) => setInquiryType(event.target.value as InquiryType)}
          className="mt-2 w-full border border-zinc-300 bg-[#FAF9F6] px-3.5 py-2.5 text-sm text-zinc-950 focus:border-blue-700 focus:bg-white focus:outline-none"
        >
          {INQUIRY_TYPES.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label
          htmlFor="contact-message"
          className="block font-mono text-xs font-semibold uppercase tracking-wider text-zinc-700"
        >
          Message
        </label>
        <textarea
          id="contact-message"
          rows={5}
          value={message}
          onChange={(event) => {
            setMessage(event.target.value);
            if (errors.message) {
              setErrors((prev) => ({ ...prev, message: undefined }));
            }
          }}
          placeholder="Share software pricing updates, product submission details, or partnership questions..."
          aria-invalid={Boolean(errors.message)}
          className="mt-2 w-full border border-zinc-300 bg-[#FAF9F6] px-3.5 py-2.5 text-sm text-zinc-950 placeholder:text-zinc-400 focus:border-blue-700 focus:bg-white focus:outline-none"
        />
        {errors.message && (
          <p className="mt-1.5 text-xs font-medium text-red-700">
            {errors.message}
          </p>
        )}
      </div>

      <button
        type="submit"
        className="inline-flex cursor-pointer items-center justify-center gap-2 bg-blue-700 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-blue-800"
      >
        <Send aria-hidden="true" className="h-4 w-4" />
        Submit Inquiry
      </button>
    </form>
  );
}
