import type { Dictionary } from "@/data/content.vi";
import { icons } from "./icons";

// Thanh link mạng xã hội cố định dọc bên phải — luôn hiển thị (ẩn trên mobile).
export default function SocialDock({
  socials,
}: {
  socials: Dictionary["socials"];
}) {
  return (
    <div className="fixed right-4 top-1/2 z-40 hidden -translate-y-1/2 flex-col items-center gap-4 lg:flex">
      {socials.map((s) => {
        const Icon = icons[s.icon];
        return (
          <a
            key={s.label}
            href={s.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={s.label}
            title={s.label}
            className="flex h-12 w-12 items-center justify-center rounded-full border border-border bg-card/70 text-muted backdrop-blur-sm transition-all hover:-translate-y-1 hover:border-primary hover:text-primary"
          >
            {Icon && <Icon width={24} height={24} />}
          </a>
        );
      })}
      <span className="mt-2 h-16 w-px bg-border" />
    </div>
  );
}
