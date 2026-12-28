"use client";

import React, { useState } from "react";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { CursorAura, MagneticWrap } from "@/components/editorial/HumanMotion";
import { CONTACT_COPY } from "@/content/site-data";

const ENDPOINT = process.env.NEXT_PUBLIC_CONTACT_ENDPOINT ?? "";

export default function ContactPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "unconfigured" | "error" | "success">("idle");
  const [fieldError, setFieldError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFieldError(null);

    if (!name.trim() || !email.trim() || !email.includes("@") || !message.trim()) {
      setFieldError("Please enter your name, a valid work email, and a short note about what you want to achieve.");
      return;
    }

    // Honest behavior: never simulate a successful submission without an approved endpoint!
    if (!ENDPOINT) {
      setStatus("unconfigured");
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch(ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, company, message }),
      });
      if (!res.ok) throw new Error("Failed");
      setStatus("success");
      setName("");
      setEmail("");
      setCompany("");
      setMessage("");
    } catch {
      setStatus("error");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#f5f3ee] text-[#141518]">
      <SiteHeader defaultPolarity="light" />
      <CursorAura tone="light" />

      <main
        id="main-content"
        data-surface="light"
        className="mx-auto max-w-[1440px] px-5 pt-36 pb-28 sm:px-8 lg:px-14 lg:pt-44"
      >
        <div className="grid gap-14 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-5">
            <h1 className="text-[clamp(2.4rem,5vw,4.25rem)] font-normal leading-[1.03] tracking-[-0.035em]">
              {CONTACT_COPY.heading}
            </h1>
            <p className="max-w-[42ch] text-base leading-relaxed text-[#4c5158] sm:text-lg">
              {CONTACT_COPY.intro}
            </p>
            <p className="max-w-[40ch] pt-4 text-xs leading-relaxed text-[#686d75]">
              {CONTACT_COPY.privacyNote}
            </p>
          </div>

          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="space-y-6 rounded-[26px] border border-black/10 bg-[#fdfcfa] p-7 sm:p-10"
            >
              <div className="grid gap-6 sm:grid-cols-2">
                <label className="block space-y-2">
                  <span className="text-sm font-medium text-[#141518]">
                    {CONTACT_COPY.fields.name}
                  </span>
                  <input
                    type="text"
                    name="name"
                    autoComplete="name"
                    placeholder="Siva Balaji…"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full rounded-xl border border-black/15 bg-white px-4 py-3 text-sm text-[#141518] transition-colors focus:border-[#006b97]"
                  />
                </label>

                <label className="block space-y-2">
                  <span className="text-sm font-medium text-[#141518]">
                    {CONTACT_COPY.fields.email}
                  </span>
                  <input
                    type="email"
                    name="email"
                    autoComplete="email"
                    spellCheck={false}
                    placeholder="abc@company.com…"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full rounded-xl border border-black/15 bg-white px-4 py-3 text-sm text-[#141518] transition-colors focus:border-[#006b97]"
                  />
                </label>
              </div>

              <label className="block space-y-2">
                <span className="text-sm font-medium text-[#141518]">
                  {CONTACT_COPY.fields.company}
                </span>
                <input
                  type="text"
                  name="company"
                  autoComplete="organization"
                  placeholder="Acme Logistics…"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  className="w-full rounded-xl border border-black/15 bg-white px-4 py-3 text-sm text-[#141518] transition-colors focus:border-[#006b97]"
                />
              </label>

              <label className="block space-y-2">
                <span className="text-sm font-medium text-[#141518]">
                  {CONTACT_COPY.fields.message}
                </span>
                <textarea
                  name="message"
                  rows={5}
                  autoComplete="off"
                  placeholder="Tell us the workflow or problem you want to improve…"
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full resize-none rounded-xl border border-black/15 bg-white px-4 py-3 text-sm text-[#141518] transition-colors focus:border-[#006b97]"
                />
              </label>

              {fieldError && (
                <p role="alert" aria-live="polite" className="text-sm text-[#8e2b2b]">
                  {fieldError}
                </p>
              )}

              {status === "unconfigured" && (
                <p
                  role="status"
                  aria-live="polite"
                  className="rounded-xl border border-[#8a4b16]/25 bg-[#fdf4ec] px-4 py-3 text-sm text-[#8a4b16]"
                >
                  This enquiry form is validated and ready, but no live delivery
                  endpoint has been configured yet. Nothing was submitted.
                </p>
              )}

              {status === "error" && (
                <p role="alert" aria-live="polite" className="text-sm text-[#8e2b2b]">
                  {CONTACT_COPY.error}
                </p>
              )}

              {status === "success" && (
                <p role="status" aria-live="polite" className="text-sm text-[#235d47]">
                  {CONTACT_COPY.success}
                </p>
              )}

              <div className="pt-2">
                <MagneticWrap>
                  <button
                    type="submit"
                    disabled={submitting}
                    className="rounded-full bg-[#141518] px-8 py-3.5 text-sm font-medium text-[#f5f3ee] transition-colors hover:bg-[#006b97] disabled:opacity-50 cursor-pointer"
                  >
                    {submitting ? "Sending…" : CONTACT_COPY.submit}
                  </button>
                </MagneticWrap>
              </div>
            </form>
          </div>
        </div>
      </main>

      <SiteFooter showInvite={false} />
    </div>
  );
}
