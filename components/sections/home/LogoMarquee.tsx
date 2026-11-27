/**
 * Client logo strip. [PLACEHOLDER] — these are neutral placeholder marks, NOT real clients.
 * Replace with real client logos (with permission) as SVGs in /public/clients.
 */
const placeholders = Array.from(
  { length: 8 },
  (_, i) => `Client ${String(i + 1).padStart(2, "0")}`,
);

const shapes = [
  <circle key="c" cx="12" cy="12" r="8" />,
  <rect key="r" x="4" y="4" width="16" height="16" rx="4" />,
  <path key="t" d="M12 3 21 20H3Z" />,
  <path key="h" d="M12 2 21 7v10l-9 5-9-5V7Z" />,
];

function Mark({ label, i }: { label: string; i: number }) {
  return (
    <li className="flex shrink-0 items-center gap-2.5 px-8 text-slate md:px-12">
      <svg viewBox="0 0 24 24" className="size-7 fill-current" aria-hidden="true">
        {shapes[i % shapes.length]}
      </svg>
      <span className="font-display text-xl font-semibold tracking-tight whitespace-nowrap">
        {label}
      </span>
    </li>
  );
}

export function LogoMarquee() {
  return (
    <section
      aria-label="Clients"
      className="relative z-10 border-y border-line bg-ivory/70 py-8 backdrop-blur"
    >
      <div className="container-page mb-5 flex flex-wrap items-center justify-between gap-2">
        <p className="text-sm font-medium text-slate">
          Trusted by founders and teams across India, the Middle East, Europe &amp; the US
        </p>
        <p className="text-xs text-slate">[PLACEHOLDER: client logos]</p>
      </div>
      <div
        data-loop
        className="group relative flex overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_10%,#000_90%,transparent)]"
      >
        <div className="flex w-max animate-marquee group-hover:[animation-play-state:paused]">
          {[0, 1].map((dup) => (
            <ul
              key={dup}
              aria-hidden={dup === 1 || undefined}
              className="flex shrink-0 items-center"
            >
              {placeholders.map((p, i) => (
                <Mark key={p} label={p} i={i} />
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
}
