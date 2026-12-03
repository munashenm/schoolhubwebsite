import { siteConfig } from "@/lib/config";
import { cn } from "@/lib/utils";

type StoreBadgesProps = {
  className?: string;
};

function AndroidIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden
      className={cn("h-6 w-6", className)}
      fill="currentColor"
    >
      <path d="M17.6 9.48l1.84-3.18a.5.5 0 10-.87-.5l-1.86 3.22A7.9 7.9 0 0012 8c-1.62 0-3.12.48-4.71 1.02L5.43 5.8a.5.5 0 10-.87.5l1.84 3.18C3.97 10.9 2.5 13.2 2.5 16v.5h19V16c0-2.8-1.47-5.1-3.9-6.52zM8.25 13.25a.75.75 0 110-1.5.75.75 0 010 1.5zm7.5 0a.75.75 0 110-1.5.75.75 0 010 1.5zM4.5 17.5h15v1.25c0 .97-.78 1.75-1.75 1.75h-.5v2a.75.75 0 01-1.5 0v-2h-7.5v2a.75.75 0 01-1.5 0v-2h-.5A1.75 1.75 0 014.5 18.75V17.5z" />
    </svg>
  );
}

export function StoreBadges({ className }: StoreBadgesProps) {
  return (
    <div className={cn("flex flex-wrap items-center gap-3", className)}>
      <a
        href={siteConfig.playStoreUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex min-h-11 min-w-[9.5rem] items-center gap-3 rounded-xl border border-border bg-ink px-4 py-3 text-white"
      >
        <AndroidIcon className="h-7 w-7 shrink-0 text-[#3DDC84]" />
        <span className="text-left leading-tight">
          <span className="block text-[10px] uppercase tracking-wide text-white/60">
            Get it on
          </span>
          <span className="block text-sm font-semibold">Google Play</span>
        </span>
      </a>
    </div>
  );
}
