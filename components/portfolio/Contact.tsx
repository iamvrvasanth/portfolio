"use client";

import { useRef, useState, type FormEvent } from "react";
import {
  ArrowUpRight,
  Check,
  Copy,
  FolderGit,
  Link2,
  LoaderCircle,
  Mail,
} from "lucide-react";

import { Container } from "@/components/Container";
import { portfolioContent, profile } from "@/data/profile";

type FormStatus = "idle" | "sending" | "success" | "error";

type DraftFields = {
  name: string;
  email: string;
  message: string;
};

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function buildGmailComposeUrl(to: string, draft: DraftFields) {
  const subject = draft.name
    ? `Portfolio inquiry from ${draft.name}`
    : "Portfolio inquiry";
  const lines = [
    draft.message || "Hi Vasanth,",
    "",
    draft.name ? `From: ${draft.name}` : "",
    draft.email ? `Reply email: ${draft.email}` : "",
  ].filter((line, idx, arr) => line !== "" || (idx > 0 && arr[idx - 1] !== ""));
  const body = lines.join("\n").trim();

  const params = new URLSearchParams({
    view: "cm",
    fs: "1",
    to,
    su: subject,
    body,
  });
  return `https://mail.google.com/mail/?${params.toString()}`;
}

function buildMailtoUrl(to: string, draft: DraftFields) {
  const subject = draft.name
    ? `Portfolio inquiry from ${draft.name}`
    : "Portfolio inquiry";
  const body = [
    draft.message || "Hi Vasanth,",
    draft.name ? `\nFrom: ${draft.name}` : "",
    draft.email ? `Reply email: ${draft.email}` : "",
  ]
    .filter(Boolean)
    .join("\n");
  return `mailto:${encodeURIComponent(to)}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export function Contact() {
  const [status, setStatus] = useState<FormStatus>("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const [isNotConfigured, setIsNotConfigured] = useState(false);
  const [copied, setCopied] = useState(false);
  const [copyMessage, setCopyMessage] = useState("");
  const [draft, setDraft] = useState<DraftFields>({
    name: "",
    email: "",
    message: "",
  });
  const submitting = useRef(false);
  const copyTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const gmailUrl = buildGmailComposeUrl(profile.email, draft);
  const mailtoUrl = buildMailtoUrl(profile.email, draft);

  const copyEmail = async () => {
    try {
      if (!navigator.clipboard) {
        throw new Error("Clipboard access is unavailable in this browser.");
      }
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setCopyMessage("Email address copied.");
      if (copyTimer.current) clearTimeout(copyTimer.current);
      copyTimer.current = setTimeout(() => setCopied(false), 2600);
    } catch {
      setCopied(false);
      setCopyMessage(
        `Could not copy automatically. Select this address: ${profile.email}`,
      );
    }
  };

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    if (submitting.current || !form.reportValidity()) return;

    const formData = new FormData(form);
    const name = String(formData.get("name") ?? "").trim();
    const email = String(formData.get("email") ?? "").trim();
    const message = String(formData.get("message") ?? "").trim();

    setDraft({ name, email, message });
    setIsNotConfigured(false);

    if (!name) {
      setStatus("error");
      setErrorMessage("Enter your name.");
      return;
    }
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
      setStatus("error");
      setErrorMessage("Enter a valid email address so I can reply.");
      return;
    }
    if (name.length > 100) {
      setStatus("error");
      setErrorMessage("Your name must be 100 characters or fewer.");
      return;
    }
    if (message.length < 10 || message.length > 5000) {
      setStatus("error");
      setErrorMessage("Your message must be between 10 and 5,000 characters.");
      return;
    }

    submitting.current = true;
    setStatus("sending");
    setErrorMessage("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          message,
          website: String(formData.get("website") ?? ""),
        }),
      });
      const payload: unknown = await response.json().catch(() => null);

      if (!response.ok) {
        if (isRecord(payload) && payload.code === "NOT_CONFIGURED") {
          setIsNotConfigured(true);
        }
        const messageFromServer =
          isRecord(payload) && typeof payload.error === "string"
            ? payload.error
            : "Your message could not be sent. Please try again.";
        throw new Error(messageFromServer);
      }

      setStatus("success");
      setDraft({ name: "", email: "", message: "" });
      form.reset();
    } catch (error) {
      setStatus("error");
      setErrorMessage(
        error instanceof Error
          ? error.message
          : "A network error stopped your message. Please try again.",
      );
    } finally {
      submitting.current = false;
    }
  };

  return (
    <section
      id="contact"
      className="section-wrap border-border w-full border-t"
    >
      <Container>
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start lg:gap-16">
          <div className="lg:col-span-6">
            <p className="section-kicker">{portfolioContent.contact.kicker}</p>
            <h2 className="font-heading mt-4 max-w-2xl text-[clamp(2.25rem,4.5vw,4.25rem)] leading-[1.02] font-medium tracking-[-0.045em] text-balance">
              {portfolioContent.contact.title}
            </h2>
            <p className="text-muted-foreground mt-6 max-w-xl text-base leading-7 text-pretty">
              {portfolioContent.contact.description}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href={gmailUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="border-border bg-card text-foreground hover:border-accent-secondary/50 inline-flex min-h-11 items-center gap-2.5 rounded-full border px-4 text-sm font-medium transition-[border-color,color,transform] duration-150 active:scale-[0.97]"
              >
                <Mail
                  className="text-accent-secondary size-4"
                  aria-hidden="true"
                />
                {profile.email}
              </a>
              <button
                type="button"
                onClick={copyEmail}
                className="border-border bg-card text-foreground hover:border-accent-secondary/50 inline-flex min-h-11 items-center gap-2 rounded-full border px-4 text-sm font-medium transition-[border-color,color,transform] duration-150 active:scale-[0.97]"
              >
                {copied ? (
                  <>
                    <Check
                      className="size-4 text-emerald-500"
                      aria-hidden="true"
                    />
                    Copied!
                  </>
                ) : (
                  <>
                    <Copy className="size-4" aria-hidden="true" />
                    Copy email
                  </>
                )}
              </button>
            </div>
            <p className="sr-only" aria-live="polite">
              {copyMessage}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-4 text-sm">
              <a
                href={gmailUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-accent-secondary hover:text-foreground inline-flex items-center gap-1.5 font-medium transition-colors"
              >
                Compose in Gmail
                <ArrowUpRight className="size-3.5" aria-hidden="true" />
              </a>
              <span className="text-border">·</span>
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-foreground inline-flex items-center gap-2 transition-colors"
              >
                <FolderGit className="size-4" aria-hidden="true" />
                GitHub
                <ArrowUpRight className="size-3.5" aria-hidden="true" />
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-foreground inline-flex items-center gap-2 transition-colors"
              >
                <Link2 className="size-4" aria-hidden="true" />
                LinkedIn
                <ArrowUpRight className="size-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            <form
              onSubmit={submit}
              className="border-border bg-card rounded-3xl border p-6 sm:p-8"
              aria-busy={status === "sending"}
            >
              <fieldset
                disabled={status === "sending"}
                className="min-w-0 space-y-5 border-0 p-0"
              >
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="text-foreground mb-2 block text-sm font-medium"
                    >
                      {portfolioContent.contact.nameLabel}
                      <span aria-hidden="true"> *</span>
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      required
                      maxLength={100}
                      value={draft.name}
                      onChange={(e) =>
                        setDraft((prev) => ({ ...prev, name: e.target.value }))
                      }
                      placeholder="Your name"
                      className="border-input bg-background text-foreground placeholder:text-muted-foreground focus-visible:ring-ring min-h-12 w-full rounded-xl border px-4 py-3 text-base outline-none focus-visible:ring-2 focus-visible:ring-offset-2"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="text-foreground mb-2 block text-sm font-medium"
                    >
                      {portfolioContent.contact.emailLabel}
                      <span aria-hidden="true"> *</span>
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      inputMode="email"
                      required
                      maxLength={254}
                      value={draft.email}
                      onChange={(e) =>
                        setDraft((prev) => ({ ...prev, email: e.target.value }))
                      }
                      placeholder="you@company.com"
                      className="border-input bg-background text-foreground placeholder:text-muted-foreground focus-visible:ring-ring min-h-12 w-full rounded-xl border px-4 py-3 text-base outline-none focus-visible:ring-2 focus-visible:ring-offset-2"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="text-foreground mb-2 block text-sm font-medium"
                  >
                    {portfolioContent.contact.messageLabel}
                    <span aria-hidden="true"> *</span>
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    required
                    minLength={10}
                    maxLength={5000}
                    rows={5}
                    value={draft.message}
                    onChange={(e) =>
                      setDraft((prev) => ({ ...prev, message: e.target.value }))
                    }
                    placeholder="Share a quick overview of the role, team, or problem..."
                    aria-describedby="contact-message-hint"
                    className="border-input bg-background text-foreground placeholder:text-muted-foreground focus-visible:ring-ring min-h-36 w-full rounded-xl border px-4 py-3 text-base leading-7 outline-none focus-visible:ring-2 focus-visible:ring-offset-2"
                  />
                  <p
                    id="contact-message-hint"
                    className="text-muted-foreground mt-2 text-xs leading-5"
                  >
                    10 to 5,000 characters.
                  </p>
                </div>

                <div
                  aria-hidden="true"
                  className="absolute -left-[10000px] h-px w-px overflow-hidden"
                >
                  <label htmlFor="contact-website">
                    Leave this field empty
                  </label>
                  <input
                    id="contact-website"
                    name="website"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                  />
                </div>

                {status === "error" ? (
                  <div
                    role="alert"
                    aria-live="assertive"
                    className="border-border bg-muted/60 text-foreground rounded-2xl border p-4 text-sm leading-6"
                  >
                    <p className="font-medium">{errorMessage}</p>
                    <div className="mt-3 flex flex-wrap items-center gap-2.5">
                      <a
                        href={gmailUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="magnetic-link magnetic-link-primary !min-h-9 !px-4 !text-xs"
                      >
                        <Mail className="size-3.5" aria-hidden="true" />
                        Send via Gmail
                        <ArrowUpRight className="size-3.5" aria-hidden="true" />
                      </a>
                      {isNotConfigured ? (
                        <a
                          href={mailtoUrl}
                          className="border-border bg-card text-foreground hover:border-accent-secondary/50 inline-flex min-h-9 items-center gap-1.5 rounded-full border px-3.5 text-xs font-medium transition-colors"
                        >
                          Open email app
                        </a>
                      ) : null}
                      <button
                        type="button"
                        onClick={copyEmail}
                        className="border-border bg-card text-foreground hover:border-accent-secondary/50 inline-flex min-h-9 items-center gap-1.5 rounded-full border px-3.5 text-xs font-medium transition-colors"
                      >
                        {copied ? "Copied!" : "Copy email"}
                      </button>
                    </div>
                  </div>
                ) : null}

                {status === "success" ? (
                  <p
                    role="status"
                    aria-live="polite"
                    className="flex items-start gap-2 text-sm font-medium text-emerald-600 dark:text-emerald-400"
                  >
                    <Check className="mt-0.5 size-4 shrink-0" />
                    {portfolioContent.contact.success}
                  </p>
                ) : null}

                <div className="flex flex-col gap-3 sm:flex-row">
                  <button
                    type="submit"
                    disabled={status === "sending"}
                    className="magnetic-link magnetic-link-primary flex-1 disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {status === "sending" ? (
                      <>
                        <LoaderCircle
                          aria-hidden="true"
                          className="size-4 animate-spin motion-reduce:animate-none"
                        />
                        Sending…
                      </>
                    ) : (
                      <>
                        {portfolioContent.contact.action}
                        <ArrowUpRight className="size-4" aria-hidden="true" />
                      </>
                    )}
                  </button>
                  <a
                    href={gmailUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="magnetic-link magnetic-link-outline"
                  >
                    <Mail className="size-4" aria-hidden="true" />
                    Open in Gmail
                  </a>
                </div>
              </fieldset>
            </form>
          </div>
        </div>
      </Container>
    </section>
  );
}
