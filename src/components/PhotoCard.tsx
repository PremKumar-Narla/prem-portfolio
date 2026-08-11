import Image from "next/image";
import { profile } from "@/data/info";
import { cn } from "@/lib/cn";

type Variant = "hero" | "portrait";

const SIZE = {
  hero: { w: 640, h: 640, max: "max-w-[26rem]" },
  portrait: { w: 720, h: 720, max: "max-w-[22rem]" },
} as const;

/**
 * Editorial portrait card. If `profile.avatar` points at a real image it's used;
 * otherwise a designed monogram stands in — drop a headshot into /public and set
 * `profile.avatar` to swap it.
 */
export function PhotoCard({
  variant = "hero",
  priority = false,
  className,
}: {
  variant?: Variant;
  priority?: boolean;
  className?: string;
}) {
  const { w, h, max } = SIZE[variant];
  const initials = profile.name
    .split(" ")
    .map((p) => p[0])
    .slice(0, 2)
    .join("");

  return (
    <div className={cn("relative mx-auto w-full", max, className)}>
      <div className="relative">
        {/* Offset lime backdrop */}
        <div
          aria-hidden
          className="absolute inset-0 -translate-x-3 -translate-y-3 rounded-[26px] bg-iris"
        />

        <div className="relative overflow-hidden rounded-[24px] border-2 border-ink-950 bg-paper-card shadow-[0_24px_60px_-30px_rgba(0,0,0,0.25)] dark:shadow-[0_30px_60px_-25px_rgba(0,0,0,0.6)]">
          <div className="relative">
            {profile.avatar ? (
              <Image
                src={profile.avatar}
                alt={`${profile.name} — portrait`}
                width={w}
                height={h}
                priority={priority}
                className="block aspect-square w-full scale-[1.02] object-cover"
              />
            ) : (
              <MonogramPortrait initials={initials} />
            )}

            {/* Location pill — bottom-left, always dark */}
            <span className="absolute bottom-3 left-3 inline-flex items-center gap-2 rounded-sm bg-neutral-950/95 px-2.5 py-1.5 text-white backdrop-blur-sm">
              <span aria-hidden className="inline-block h-2 w-2 rounded-[1px] bg-iris" />
              <span className="font-mono text-[10px] uppercase tracking-[0.22em]">
                Illinois · US
              </span>
            </span>
          </div>

          {/* Caption strip */}
          <figcaption className="grid grid-cols-[1fr_auto] items-end gap-6 px-5 py-4">
            <div className="min-w-0">
              <p className="font-serif text-lg leading-none text-ink-950">
                {profile.short}
              </p>
              <p className="mt-1.5 truncate font-mono text-[10px] uppercase tracking-[0.22em] text-ink-500">
                {profile.title}
              </p>
            </div>
            <div className="text-right">
              <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-ink-500">
                Edition 01
              </p>
              <p className="mt-1 font-serif text-xs italic text-iris-deep">
                hello,&nbsp;world
              </p>
            </div>
          </figcaption>
        </div>
      </div>

      {/* Signature line under the card */}
      <div className="mt-7 flex items-center gap-3 text-ink-500">
        <span aria-hidden className="block h-px flex-1 bg-ink-200" />
        <span className="font-serif text-xs italic text-ink-700">
          {profile.name}
        </span>
        <span aria-hidden className="block h-px flex-1 bg-ink-200" />
      </div>
    </div>
  );
}

function MonogramPortrait({ initials }: { initials: string }) {
  return (
    <div className="relative grid aspect-square w-full place-items-center overflow-hidden bg-paper-soft">
      {/* Soft lime glow */}
      <div
        aria-hidden
        className="absolute left-1/2 top-1/2 h-3/4 w-3/4 -translate-x-1/2 -translate-y-1/2 rounded-full bg-iris/20 blur-3xl"
      />
      {/* Concentric ring motif */}
      <svg
        aria-hidden
        viewBox="0 0 200 200"
        className="absolute inset-0 h-full w-full text-ink-200"
      >
        <circle cx="100" cy="100" r="92" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="3 6" />
        <circle cx="100" cy="100" r="66" fill="none" stroke="currentColor" strokeWidth="1" />
      </svg>
      <span className="relative font-serif text-[5.5rem] leading-none text-ink-950">
        {initials}
      </span>
    </div>
  );
}
