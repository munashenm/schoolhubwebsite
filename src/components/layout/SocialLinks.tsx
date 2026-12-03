import type { ReactNode } from "react";
import { siteConfig } from "@/lib/config";
import { cn } from "@/lib/utils";

function Icon({ children }: { children: ReactNode }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden className="h-5 w-5" fill="currentColor">
      {children}
    </svg>
  );
}

const links = [
  {
    label: "SchoolHub SA on Facebook",
    href: siteConfig.social.facebook,
    icon: (
      <Icon>
        <path d="M14.5 8.5V6.8c0-.7.5-1 1.2-1H17V3h-2.1C12.4 3 11 4.5 11 6.6v1.9H9v2.7h2V21h3.5v-9.8h2.3l.4-2.7h-2.7z" />
      </Icon>
    ),
  },
  {
    label: "SchoolHub SA on LinkedIn",
    href: siteConfig.social.linkedin,
    icon: (
      <Icon>
        <path d="M6.5 9.5H3.7V20h2.8V9.5zM5.1 3.8A1.7 1.7 0 103.4 5.5 1.7 1.7 0 005.1 3.8zM20.3 20h-2.8v-5.6c0-1.6-.6-2.6-2-2.6a2.1 2.1 0 00-2 1.4 2.6 2.6 0 00-.1.9V20h-2.8s.1-9.3 0-10.5h2.8v1.7a3.3 3.3 0 012.9-1.6c2.1 0 3.7 1.4 3.7 4.4V20z" />
      </Icon>
    ),
  },
  {
    label: "SchoolHub SA training on YouTube",
    href: siteConfig.social.youtube,
    icon: (
      <Icon>
        <path d="M22 12.2s0-3.2-.4-4.6c-.2-.9-.9-1.6-1.8-1.8C18.2 5.4 12 5.4 12 5.4s-6.2 0-7.8.4c-.9.2-1.6.9-1.8 1.8C2 9 2 12.2 2 12.2s0 3.2.4 4.6c.2.9.9 1.6 1.8 1.8 1.6.4 7.8.4 7.8.4s6.2 0 7.8-.4c.9-.2 1.6-.9 1.8-1.8.4-1.4.4-4.6.4-4.6zM10 15.5v-6.6l5.2 3.3-5.2 3.3z" />
      </Icon>
    ),
  },
  {
    label: "SchoolHub SA on Google Play",
    href: siteConfig.playStoreUrl,
    icon: (
      <Icon>
        <path d="M4.2 3.4l9.2 8.6L4.2 20.6c-.3-.3-.5-.8-.5-1.4V4.8c0-.6.2-1.1.5-1.4zm10.3 9.5l2.2 2.1-8.4 4.8 6.2-6.9zm2.8-1.5l2.2 1.3c.6.4.6 1.2 0 1.6l-2.2 1.3-2.5-2.1 2.5-2.1zM8.3 4.2l8.4 4.8-2.2 2.1L8.3 4.2z" />
      </Icon>
    ),
  },
];

export function SocialLinks({
  tone = "dark",
  className,
}: {
  tone?: "dark" | "light";
  className?: string;
}) {
  return (
    <ul className={cn("flex flex-wrap gap-2", className)}>
      {links.map((link) => (
        <li key={link.href}>
          <a
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={link.label}
            className={cn(
              "inline-flex h-11 w-11 items-center justify-center rounded-md transition-colors",
              tone === "dark"
                ? "text-white/70 hover:bg-white/10 hover:text-white"
                : "border border-border text-ink hover:border-border-strong hover:text-brand",
            )}
          >
            {link.icon}
          </a>
        </li>
      ))}
    </ul>
  );
}
