"use client";

import { useState } from "react";
import { Phone } from "lucide-react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type PhoneRevealProps = {
  phone: string;
  className?: string;
};

export function PhoneReveal({ phone, className }: PhoneRevealProps) {
  const [revealed, setRevealed] = useState(false);

  if (!revealed) {
    return (
      <Button
        type="button"
        variant="outline"
        className={className}
        onClick={() => setRevealed(true)}
      >
        <Phone />
        Reveal phone
      </Button>
    );
  }

  return (
    <a
      href={`tel:${phone.replace(/\s+/g, "")}`}
      className={cn(
        "text-foreground inline-flex items-center gap-2 font-mono text-sm underline-offset-4 hover:underline",
        className,
      )}
    >
      <Phone className="size-4" aria-hidden />
      {phone}
    </a>
  );
}
