"use client";

import { useState, type FormEvent } from "react";
import { ArrowUpRight, Check, Mail } from "lucide-react";

import { Container } from "@/components/Container";
import { portfolioContent, profile } from "@/data/profile";

type FormStatus = "idle" | "success" | "error";

export function Contact() {
  const [status, setStatus] = useState<FormStatus>("idle");

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);
    const name = String(formData.get("name") ?? "").trim();
    const email = String(formData.get("email") ?? "").trim();
    const message = String(formData.get("message") ?? "").trim();

    if (!name || !message || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setStatus("error");
      return;
    }

    const subject = encodeURIComponent(`Portfolio inquiry from ${name}`);
    const body = encodeURIComponent(
      `${message}\n\nFrom: ${name}\nEmail: ${email}`,
    );
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    setStatus("success");
  };

  return (
    <section id="contact" className="section-wrap border-border/70 border-t">
      <Container>
        <div className="grid grid-cols-4 gap-10 md:grid-cols-8 lg:grid-cols-12">
          <div className="col-span-4 md:col-span-8 lg:col-span-7">
            <p className="section-kicker">{portfolioContent.contact.kicker}</p>
            <h2 className="font-heading mt-5 max-w-4xl text-[clamp(3rem,8vw,7.5rem)] leading-[0.9] tracking-[-0.075em]">
              {portfolioContent.contact.title}
            </h2>
            <p className="text-muted-foreground mt-7 max-w-xl text-sm leading-7">
              {portfolioContent.contact.description}
            </p>
            <a
              href={`mailto:${profile.email}`}
              className="text-foreground hover:text-secondary mt-8 inline-flex items-center gap-3 text-sm transition-colors"
            >
              <Mail className="text-secondary size-4" />
              {profile.email}
            </a>
          </div>

          <div className="col-span-4 md:col-span-6 md:col-start-2 lg:col-span-4 lg:col-start-9">
            <form onSubmit={submit} className="space-y-5" noValidate>
              <FloatingField
                name="name"
                label={portfolioContent.contact.nameLabel}
                required
              />
              <FloatingField
                name="email"
                label={portfolioContent.contact.emailLabel}
                type="email"
                required
              />
              <FloatingField
                name="message"
                label={portfolioContent.contact.messageLabel}
                multiline
                required
              />
              {status !== "idle" ? (
                <p
                  role="status"
                  className={
                    status === "success"
                      ? "text-secondary flex items-start gap-2 text-sm"
                      : "text-destructive text-sm"
                  }
                >
                  {status === "success" ? (
                    <Check className="mt-0.5 size-4 shrink-0" />
                  ) : null}
                  {status === "success"
                    ? portfolioContent.contact.success
                    : portfolioContent.contact.error}
                </p>
              ) : null}
              <button
                type="submit"
                className="magnetic-link magnetic-link-primary w-full"
              >
                {portfolioContent.contact.action}
                <ArrowUpRight className="size-4" />
              </button>
            </form>
          </div>
        </div>
      </Container>
    </section>
  );
}

function FloatingField({
  name,
  label,
  type = "text",
  multiline = false,
  required = false,
}: {
  name: string;
  label: string;
  type?: string;
  multiline?: boolean;
  required?: boolean;
}) {
  const shared =
    "peer w-full rounded-2xl border border-border bg-card/40 px-4 pb-3 pt-6 text-sm text-foreground outline-none transition-colors placeholder:text-transparent focus:border-secondary";
  const props = {
    id: name,
    name,
    placeholder: " ",
    required,
    className: shared,
  };

  return (
    <div className="floating-field relative">
      {multiline ? (
        <textarea {...props} rows={4} />
      ) : (
        <input
          {...props}
          type={type}
          autoComplete={name === "name" ? "name" : "email"}
        />
      )}
      <label
        htmlFor={name}
        className="text-muted-foreground peer-focus:text-secondary pointer-events-none absolute top-2 left-4 text-[0.65rem] transition-all peer-placeholder-shown:top-[1.15rem] peer-placeholder-shown:text-sm peer-focus:top-2 peer-focus:text-[0.65rem]"
      >
        {label}
      </label>
    </div>
  );
}
