import { useState, type FormEvent } from "react";
import { FaGithub, FaLinkedin } from "react-icons/fa6";
import {
  LuCircleAlert,
  LuCheck,
  LuCircleCheck,
  LuCopy,
  LuLoaderCircle,
  LuSend,
} from "react-icons/lu";
import { portfolioData } from "../data/portfolioData";
import { SectionHeading } from "./SectionHeading";
import { ScrollReveal } from "./ScrollReveal";

type SubmitStatus = "idle" | "submitting" | "success" | "error";

export function Contact() {
  const [copied, setCopied] = useState(false);
  const [status, setStatus] = useState<SubmitStatus>("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [botcheck, setBotcheck] = useState(false);

  const { profile } = portfolioData;
  const accessKey = import.meta.env.VITE_WEB3FORMS_KEY;

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback if clipboard API is unavailable
    }
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (botcheck) return;

    if (!accessKey) {
      setStatus("error");
      setErrorMessage(
        "Form service is not configured yet. Please use the direct email address on the left.",
      );
      return;
    }

    setStatus("submitting");
    setErrorMessage("");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: accessKey,
          subject: `Portfolio Inquiry from ${name}`,
          from_name: "Salman Portfolio Contact Form",
          name,
          email,
          message,
          botcheck,
        }),
      });

      const result = await response.json();

      if (response.ok && result.success) {
        setStatus("success");
        setName("");
        setEmail("");
        setMessage("");
      } else {
        setStatus("error");
        setErrorMessage(
          result.message || "Failed to send message. Please try again.",
        );
      }
    } catch {
      setStatus("error");
      setErrorMessage(
        "Network error while sending message. Please check your connection or email me directly.",
      );
    }
  };

  return (
    <section id="contact" className="bg-surface/60 py-16 sm:py-24">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <ScrollReveal delay={0.08}>
        <div className="grid gap-10 overflow-hidden rounded-3xl border border-border bg-white/85 p-5 shadow-frost backdrop-blur-md sm:p-8 lg:grid-cols-2 lg:gap-12 lg:p-10">
          {/* Kolom Kiri: Heading + Kotak Email & Copy + Sosial Media */}
          <div className="flex min-w-0 flex-col justify-between gap-7">
            <div className="min-w-0 [&>div]:mb-0">
              <ScrollReveal>
              <SectionHeading
                id="contact-heading"
                eyebrow="Contact"
                title="Let's build something clear."
                description="Open to full-time roles in Full-Stack Web Development, Data Analytics, Data Science, and Applied AI (on-site, hybrid, or remote)."
              />
              </ScrollReveal>
            </div>

            <div className="min-w-0 space-y-5">
              <div>
                <p className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                  Email
                </p>

                <div className="flex min-w-0 flex-col items-stretch justify-between gap-2.5 rounded-2xl border border-border bg-surface/80 p-2 pl-4 sm:flex-row sm:items-center">
                  <a
                    href={`mailto:${profile.email}`}
                    className="min-w-0 truncate text-sm font-medium text-foreground transition-colors hover:text-ice"
                    title={profile.email}
                  >
                    {profile.email}
                  </a>

                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-xl border border-border bg-white px-3.5 py-2 text-xs font-semibold text-foreground shadow-sm transition-all duration-200 hover:border-sky-300 hover:bg-sky-50/70 hover:text-ice active:scale-[0.98]"
                  >
                    {copied ? (
                      <>
                        <LuCheck className="h-3.5 w-3.5 text-ice" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <LuCopy className="h-3.5 w-3.5" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={profile.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-border bg-white px-4 py-2.5 text-xs font-semibold text-foreground shadow-sm transition-all duration-200 hover:border-sky-300 hover:bg-sky-50/60 hover:text-ice"
                >
                  <FaGithub className="h-4 w-4" />
                  <span>GitHub</span>
                </a>

                <a
                  href={profile.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-border bg-white px-4 py-2.5 text-xs font-semibold text-foreground shadow-sm transition-all duration-200 hover:border-sky-300 hover:bg-sky-50/60 hover:text-ice"
                >
                  <FaLinkedin className="h-4 w-4" />
                  <span>LinkedIn</span>
                </a>
              </div>
            </div>
          </div>

          {/* Kolom Kanan: Form Pesan Langsung */}
          <form onSubmit={handleSubmit} className="min-w-0 space-y-4">
            {/* Honeypot Anti-Spam */}
            <input
              type="checkbox"
              name="botcheck"
              checked={botcheck}
              onChange={(e) => setBotcheck(e.target.checked)}
              className="hidden"
              tabIndex={-1}
              autoComplete="off"
            />

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="min-w-0">
                <label
                  htmlFor="contact-name"
                  className="mb-1.5 block text-xs font-semibold text-foreground"
                >
                  Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  disabled={status === "submitting"}
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    if (status !== "idle") setStatus("idle");
                  }}
                  placeholder="Your name"
                  className="w-full min-w-0 rounded-xl border border-border bg-surface/60 px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/60 focus:border-ice focus:bg-white focus:outline-none focus:ring-2 focus:ring-ring/30 disabled:opacity-60"
                />
              </div>

              <div className="min-w-0">
                <label
                  htmlFor="contact-email"
                  className="mb-1.5 block text-xs font-semibold text-foreground"
                >
                  Email
                </label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  disabled={status === "submitting"}
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (status !== "idle") setStatus("idle");
                  }}
                  placeholder="you@company.com"
                  className="w-full min-w-0 rounded-xl border border-border bg-surface/60 px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/60 focus:border-ice focus:bg-white focus:outline-none focus:ring-2 focus:ring-ring/30 disabled:opacity-60"
                />
              </div>
            </div>

            <div className="min-w-0">
              <label
                htmlFor="contact-message"
                className="mb-1.5 block text-xs font-semibold text-foreground"
              >
                Message
              </label>
              <textarea
                id="contact-message"
                rows={4}
                required
                disabled={status === "submitting"}
                value={message}
                onChange={(e) => {
                  setMessage(e.target.value);
                  if (status !== "idle") setStatus("idle");
                }}
                placeholder="Tell me about the role or project..."
                className="w-full min-w-0 rounded-xl border border-border bg-surface/60 px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/60 focus:border-ice focus:bg-white focus:outline-none focus:ring-2 focus:ring-ring/30 disabled:opacity-60"
              />
            </div>

            {status === "success" ? (
              <div
                role="status"
                className="flex items-start gap-2.5 rounded-xl border border-sky-200 bg-sky-50/90 p-3.5 text-xs font-medium text-foreground"
              >
                <LuCircleCheck className="mt-0.5 h-4 w-4 shrink-0 text-ice" />
                <span>
                  Thank you! Your message has been sent directly to my inbox. I
                  will get back to you soon.
                </span>
              </div>
            ) : null}

            {status === "error" ? (
              <div
                role="alert"
                className="flex items-start gap-2.5 rounded-xl border border-rose-200 bg-rose-50/90 p-3.5 text-xs font-medium text-rose-800"
              >
                <LuCircleAlert className="mt-0.5 h-4 w-4 shrink-0 text-rose-600" />
                <span>{errorMessage}</span>
              </div>
            ) : null}

            <button
              type="submit"
              disabled={status === "submitting"}
              className="group inline-flex items-center gap-2 rounded-full bg-[#0F172A] px-6 py-3 text-sm font-semibold text-white shadow-frost transition-all duration-200 hover:bg-[#0284C7] hover:shadow-[0_8px_24px_-8px_rgba(2,132,199,0.55)] active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-70"
            >
              {status === "submitting" ? (
                <>
                  <LuLoaderCircle className="h-4 w-4 animate-spin" />
                  <span>Sending...</span>
                </>
              ) : (
                <>
                  <span>Send Message</span>
                  <LuSend className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                </>
              )}
            </button>
          </form>
        </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
