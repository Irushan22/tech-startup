"use client";

import { useState } from "react";
import { contact, contactSection } from "../config/siteData";

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    message: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  // Sends the enquiry through /api/contact. If email delivery isn't configured or fails,
  // falls back to opening the visitor's mail app so the message is never lost.
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (status === "sending") return;
    setStatus("sending");
    const honeypot = (e.currentTarget.elements.namedItem("website") as HTMLInputElement | null)?.value ?? "";

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...formData, website: honeypot }),
      });
      if (res.ok) {
        setStatus("sent");
        setFormData({ name: "", email: "", company: "", message: "" });
        return;
      }
      if (res.status === 400) {
        setStatus("error");
        return;
      }
    } catch {
      /* network error: use the mail-app fallback below */
    }

    const lines = [`Name: ${formData.name}`, `Email: ${formData.email}`];
    if (formData.company.trim()) lines.push(`Company: ${formData.company}`);
    lines.push(``, formData.message);
    const subject = encodeURIComponent(`New enquiry from ${formData.name}`);
    const body = encodeURIComponent(lines.join("\n"));
    setStatus("idle");
    window.location.href = `mailto:${contact.email}?subject=${subject}&body=${body}`;
  };

  return (
    <section
      id="contact"
      className="relative overflow-hidden py-24 lg:py-32"
      style={{
        background:
          "linear-gradient(135deg, var(--brand-navy-dark) 0%, var(--brand-navy) 50%, var(--brand-navy-dark) 100%)",
        fontFamily: "var(--font-raleway), sans-serif",
      }}
    >
      {/* Background Geometric Elements */}
      <div
        className="pointer-events-none absolute left-0 top-0 h-full w-full opacity-[0.04]"
        style={{ background: "#ffffff" }}
      />

      {/* Subtle Grid overlay */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.3) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Left Side – Heading & Info */}
          <div>
            <div className="mb-4 flex items-center gap-4">
              <span
                className="h-0.5 w-12"
                style={{ background: "rgba(255,255,255,0.4)" }}
              />
              <span className="text-xs font-bold uppercase tracking-widest text-white/60">
                {contactSection.eyebrow}
              </span>
            </div>

            <h2
              className="mb-6 text-3xl font-extrabold leading-tight sm:text-4xl text-white"
              style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
            >
              {contactSection.headlineLine1} <br />
              <span className="text-white/70">
                {contactSection.headlineLine2}
              </span>
            </h2>

            <p className="mb-12 text-base leading-relaxed text-white/50 max-w-md">
              {contactSection.description}
            </p>

            {/* Contact Details */}
            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <div
                  className="flex h-12 w-12 items-center justify-center bg-white/5"
                  style={{
                    clipPath:
                      "polygon(8px 0, 100% 0, 100% calc(100% - 8px), calc(100% - 8px) 100%, 0 100%, 0 8px)",
                  }}
                >
                  <svg
                    className="h-5 w-5 text-white/60"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                    />
                  </svg>
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-white/40">
                    Email Us
                  </p>
                  <p className="text-white font-medium text-sm">
                    {contact.email}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div
                  className="flex h-12 w-12 items-center justify-center bg-white/5"
                  style={{
                    clipPath:
                      "polygon(8px 0, 100% 0, 100% calc(100% - 8px), calc(100% - 8px) 100%, 0 100%, 0 8px)",
                  }}
                >
                  <svg
                    className="h-5 w-5 text-white/60"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                    />
                  </svg>
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-white/40">
                    Call Us
                  </p>
                  <p className="text-white font-medium text-sm">
                    {contact.phone}
                  </p>
                </div>
              </div>

              {contact.address && (
                <div className="flex items-center gap-4">
                  <div
                    className="flex h-12 w-12 items-center justify-center bg-white/5"
                    style={{
                      clipPath:
                        "polygon(8px 0, 100% 0, 100% calc(100% - 8px), calc(100% - 8px) 100%, 0 100%, 0 8px)",
                    }}
                  >
                    <svg
                      className="h-5 w-5 text-white/60"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                      />
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                      />
                    </svg>
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-white/40">
                      Visit Us
                    </p>
                    <p className="text-white font-medium text-sm">
                      {contact.address}
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Right Side – Contact Form */}
          <div>
            <div
              className="relative bg-white/[0.04] backdrop-blur-sm p-8 lg:p-10 min-h-[500px] flex flex-col justify-center"
              style={{
                border: "1px solid rgba(255,255,255,0.08)",
              }}
            >
              <form onSubmit={handleSubmit}>
                {/* Honeypot – hidden from people, bots tend to fill it */}
                <input
                  type="text"
                  name="website"
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                  className="absolute left-[-9999px] h-0 w-0 opacity-0"
                />
                <div className="space-y-5">
                  {/* Name */}
                  <div>
                    <label htmlFor="contact-name" className="block text-xs font-bold uppercase tracking-wider text-white/40 mb-2">
                      Your Name
                    </label>
                    <input
                      required
                      type="text"
                      id="contact-name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="John Doe"
                      className="w-full bg-white/[0.06] text-white text-sm px-4 py-3 outline-none placeholder-white/20 transition-colors duration-200 focus:bg-white/[0.1] focus-visible:ring-2 focus-visible:ring-white/30"
                      style={{
                        clipPath:
                          "polygon(8px 0, 100% 0, 100% calc(100% - 8px), calc(100% - 8px) 100%, 0 100%, 0 8px)",
                        border: "1px solid rgba(255,255,255,0.08)",
                      }}
                    />
                  </div>

                  {/* Email */}
                  <div>
                    <label htmlFor="contact-email" className="block text-xs font-bold uppercase tracking-wider text-white/40 mb-2">
                      Email Address
                    </label>
                    <input
                      required
                      type="email"
                      id="contact-email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="john@company.com"
                      className="w-full bg-white/[0.06] text-white text-sm px-4 py-3 outline-none placeholder-white/20 transition-colors duration-200 focus:bg-white/[0.1] focus-visible:ring-2 focus-visible:ring-white/30"
                      style={{
                        clipPath:
                          "polygon(8px 0, 100% 0, 100% calc(100% - 8px), calc(100% - 8px) 100%, 0 100%, 0 8px)",
                        border: "1px solid rgba(255,255,255,0.08)",
                      }}
                    />
                  </div>

                  {/* Company */}
                  <div>
                    <label htmlFor="contact-company" className="block text-xs font-bold uppercase tracking-wider text-white/40 mb-2">
                      Company
                    </label>
                    <input
                      type="text"
                      id="contact-company"
                      name="company"
                      value={formData.company}
                      onChange={handleChange}
                      placeholder="Your Company"
                      className="w-full bg-white/[0.06] text-white text-sm px-4 py-3 outline-none placeholder-white/20 transition-colors duration-200 focus:bg-white/[0.1] focus-visible:ring-2 focus-visible:ring-white/30"
                      style={{
                        clipPath:
                          "polygon(8px 0, 100% 0, 100% calc(100% - 8px), calc(100% - 8px) 100%, 0 100%, 0 8px)",
                        border: "1px solid rgba(255,255,255,0.08)",
                      }}
                    />
                  </div>

                  {/* Message */}
                  <div>
                    <label htmlFor="contact-message" className="block text-xs font-bold uppercase tracking-wider text-white/40 mb-2">
                      Message
                    </label>
                    <textarea
                      required
                      id="contact-message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Tell us about your project..."
                      rows={4}
                      className="w-full bg-white/[0.06] text-white text-sm px-4 py-3 outline-none placeholder-white/20 transition-colors duration-200 focus:bg-white/[0.1] resize-none focus-visible:ring-2 focus-visible:ring-white/30"
                      style={{
                        clipPath:
                          "polygon(8px 0, 100% 0, 100% calc(100% - 8px), calc(100% - 8px) 100%, 0 100%, 0 8px)",
                        border: "1px solid rgba(255,255,255,0.08)",
                      }}
                    />
                  </div>
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={status === "sending"}
                  className="mt-8 relative w-full inline-flex items-center justify-center gap-2 px-8 py-4 text-sm font-bold uppercase tracking-wider transition-all duration-300 hover:opacity-90 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-brand-navy"
                  style={{
                    background: "var(--btn-on-dark-bg)",
                    color: "var(--btn-on-dark-text)",
                  }}
                >
                  <svg
                    className="h-5 w-5"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                    aria-hidden="true"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                    />
                  </svg>
                  {status === "sending" ? "Sending…" : "Send Message"}
                </button>
                <div role="status" aria-live="polite" className="mt-4 text-sm">
                  {status === "sent" && (
                    <p className="text-white/80">Thank you — your message has been sent. We&apos;ll reply by email soon.</p>
                  )}
                  {status === "error" && (
                    <p className="text-red-300">Please check your details and try again.</p>
                  )}
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
