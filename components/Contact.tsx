"use client";

import { useState, type FormEvent } from "react";
import Reveal, { SectionHeading } from "./Reveal";
import { profile } from "@/data/profile";

type Status = { kind: "idle" | "submitting" | "success" | "error"; message: string };

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [company, setCompany] = useState(""); // honeypot — real visitors never fill this
  const [errors, setErrors] = useState<{ name?: string; email?: string; message?: string }>({});
  const [status, setStatus] = useState<Status>({ kind: "idle", message: "" });

  function validate(): boolean {
    const next: typeof errors = {};
    if (name.trim().length < 2) next.name = "Please enter your name (at least 2 characters).";
    if (!emailPattern.test(email.trim())) next.email = "Please enter a valid email address.";
    if (message.trim().length < 10) next.message = "Please enter a message of at least 10 characters.";
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!validate()) return;
    setStatus({ kind: "submitting", message: "Sending…" });
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: name.trim(), email: email.trim(), message: message.trim(), company }),
      });
      if (!res.ok) throw new Error("Request failed");
      setStatus({ kind: "success", message: "Thank you — your message has been sent. I will get back to you soon." });
      setName("");
      setEmail("");
      setMessage("");
      setCompany("");
      setErrors({});
    } catch {
      setStatus({
        kind: "error",
        message: `Something went wrong sending your message. Please try again, or email me directly at ${profile.email}.`,
      });
    }
  }

  const inputClass =
    "w-full rounded-2xl border border-white/12 bg-black/50 px-5 py-4 text-sm font-medium text-white placeholder:text-zinc-500 backdrop-blur focus:border-teal-300 focus:outline-none focus:ring-2 focus:ring-teal-400/30";
  const errorClass = "mt-1.5 text-sm text-red-600 dark:text-red-400";

  return (
    <section id="contact" aria-labelledby="contact-heading" className="scroll-mt-20 overflow-hidden bg-black">
      <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28 lg:px-8">
        <Reveal>
          <SectionHeading
            id="contact-heading"
            eyebrow="Contact"
            title="Get in touch"
            description="Interested in working together, or have a question about my projects? Send a message or reach me directly."
          />
        </Reveal>

        <div className="grid gap-10 lg:grid-cols-5">
          <Reveal className="lg:col-span-2">
            <div className="grid gap-4">
              <div className="glass-card glass-card-hover rounded-[1.75rem] p-6">
                <h3 className="text-[11px] font-bold uppercase tracking-[0.3em] text-teal-300">Email</h3>
                <a
                  href={`mailto:${profile.email}`}
                  className="mt-1 block break-all text-base font-bold text-white transition hover:text-teal-200 focus-visible:outline-2 focus-visible:outline-teal-400"
                >
                  {profile.email}
                </a>
              </div>
              <div className="glass-card glass-card-hover rounded-[1.75rem] p-6">
                <h3 className="text-[11px] font-bold uppercase tracking-[0.3em] text-teal-300">Phone</h3>
                <a
                  href={profile.phone.href}
                  className="mt-1 block text-base font-bold text-white transition hover:text-teal-200 focus-visible:outline-2 focus-visible:outline-teal-400"
                >
                  {profile.phone.display}
                </a>
              </div>
              <div className="glass-card glass-card-hover rounded-[1.75rem] p-6">
                <h3 className="text-[11px] font-bold uppercase tracking-[0.3em] text-teal-300">GitHub</h3>
                <ul className="mt-1 space-y-1">
                  {profile.github.map((g) => (
                    <li key={g.url}>
                      <a
                        href={g.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-base font-bold text-white transition hover:text-teal-200 focus-visible:outline-2 focus-visible:outline-teal-400"
                      >
                        {g.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="glass-card glass-card-hover rounded-[1.75rem] p-6">
                <h3 className="text-[11px] font-bold uppercase tracking-[0.3em] text-teal-300">LinkedIn</h3>
                <a
                  href={profile.linkedin.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1 block break-all text-base font-bold text-white transition hover:text-teal-200 focus-visible:outline-2 focus-visible:outline-teal-400"
                >
                  {profile.linkedin.label}
                </a>
              </div>
              <div className="glass-card glass-card-hover rounded-[1.75rem] p-6">
                <h3 className="text-[11px] font-bold uppercase tracking-[0.3em] text-teal-300">Instagram</h3>
                <a
                  href={profile.instagram.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1 block break-all text-base font-bold text-white transition hover:text-teal-200 focus-visible:outline-2 focus-visible:outline-teal-400"
                >
                  {profile.instagram.label}
                </a>
              </div>
              <div className="glass-card glass-card-hover rounded-[1.75rem] p-6">
                <h3 className="text-[11px] font-bold uppercase tracking-[0.3em] text-teal-300">Location</h3>
                <p className="mt-1 text-base font-bold text-white">{profile.location}</p>
              </div>
            </div>
          </Reveal>

          <Reveal className="lg:col-span-3">
            <form onSubmit={onSubmit} noValidate className="glass-card relative rounded-[2rem] p-7 sm:p-10">
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-name" className="mb-2 block text-sm font-bold text-zinc-100">
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? "contact-name-error" : undefined}
                    className={inputClass}
                    placeholder="Your name"
                  />
                  {errors.name ? (
                    <p id="contact-name-error" role="alert" className={errorClass}>
                      {errors.name}
                    </p>
                  ) : null}
                </div>
                <div>
                  <label htmlFor="contact-email" className="mb-2 block text-sm font-bold text-zinc-100">
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? "contact-email-error" : undefined}
                    className={inputClass}
                    placeholder="you@example.com"
                  />
                  {errors.email ? (
                    <p id="contact-email-error" role="alert" className={errorClass}>
                      {errors.email}
                    </p>
                  ) : null}
                </div>
              </div>

              <div className="mt-5">
                <label htmlFor="contact-message" className="mb-2 block text-sm font-bold text-zinc-100">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? "contact-message-error" : undefined}
                  className={inputClass}
                  placeholder="How can I help?"
                />
                {errors.message ? (
                  <p id="contact-message-error" role="alert" className={errorClass}>
                    {errors.message}
                  </p>
                ) : null}
              </div>

              {/* Honeypot: hidden from people, catches bots. Do not remove. */}
              <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden" style={{ position: "absolute" }}>
                <label htmlFor="contact-company">Company</label>
                <input
                  id="contact-company"
                  name="company"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                />
              </div>

              {status.kind === "success" ? (
                <p role="status" className="mt-5 rounded-xl bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300">
                  {status.message}
                </p>
              ) : null}
              {status.kind === "error" ? (
                <p role="alert" className="mt-5 rounded-xl bg-red-50 px-4 py-3 text-sm font-medium text-red-700 dark:bg-red-950 dark:text-red-300">
                  {status.message}
                </p>
              ) : null}

              <button
                type="submit"
                disabled={status.kind === "submitting"}
                className="mt-7 inline-flex items-center rounded-full bg-teal-400 px-8 py-4 text-sm font-bold text-black shadow-[0_12px_40px_rgba(45,212,191,0.35)] transition hover:bg-teal-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-400 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {status.kind === "submitting" ? "Sending…" : "Send message"}
              </button>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
