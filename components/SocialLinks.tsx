import { FolderGit, Link2, Mail } from "lucide-react";

import { Button } from "@/components/ui/button";
import type { SocialLink } from "@/data/profile";
import { cn } from "@/lib/utils";

const icons = {
  github: FolderGit,
  linkedin: Link2,
  email: Mail,
} as const;

type SocialLinksProps = {
  socials: SocialLink[];
  className?: string;
};

export function SocialLinks({ socials, className }: SocialLinksProps) {
  return (
    <ul className={cn("flex items-center gap-2", className)}>
      {socials.map((social) => {
        const Icon = icons[social.id];
        return (
          <li key={social.id}>
            <Button variant="outline" size="icon" asChild>
              <a
                href={social.href}
                target={social.id === "email" ? undefined : "_blank"}
                rel={
                  social.id === "email" ? undefined : "noopener noreferrer"
                }
                aria-label={social.label}
              >
                <Icon />
              </a>
            </Button>
          </li>
        );
      })}
    </ul>
  );
}
