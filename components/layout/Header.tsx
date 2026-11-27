"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useId, useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { ArrowRight, ArrowUpRight, ChevronDown, Mail, Phone, Clock } from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import { ServiceIcon } from "@/components/brand/ServiceIcon";
import { Button } from "@/components/ui/button";
import { Magnetic } from "@/components/animations/Magnetic";
import { MobileMenu } from "@/components/layout/MobileMenu";
import { mainNav, serviceGroups, services, site } from "@/lib/site";
import { cn } from "@/lib/utils";

export function Header() {
  const pathname = usePathname();
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState<string | null>(null);
  const lastY = useRef(0);

  useMotionValueEvent(scrollY, "change", (y) => {
    const delta = y - lastY.current;
    setScrolled(y > 24);
    // Hide on scroll down, reveal on scroll up. Never hide while a menu is open.
    if (!open) {
      if (y > 320 && delta > 6) setHidden(true);
      else if (delta < -6 || y < 320) setHidden(false);
    }
    lastY.current = y;
  });

  // Close menus on navigation (state adjustment during render, no effect needed)
  const [prevPath, setPrevPath] = useState(pathname);
  if (prevPath !== pathname) {
    setPrevPath(pathname);
    setOpen(null);
  }

  const isActive = (href: string) => pathname === href || pathname.startsWith(href + "/");

  return (
    <motion.header
      className="fixed inset-x-0 top-0 z-50"
      animate={{ y: hidden ? "-100%" : scrolled ? "calc(var(--utility-h) * -1)" : "0%" }}
      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
      onKeyDown={(e) => {
        if (e.key === "Escape" && open) setOpen(null);
      }}
    >
      {/* ── Utility line ── */}
      <div className="h-[var(--utility-h)] border-b border-line/70 bg-sand/80 text-[0.8rem] text-slate">
        <div className="container-page flex h-full items-center justify-center gap-5 md:justify-between">
          <p className="flex items-center gap-1.5">
            <Clock className="size-3.5 text-burgundy" aria-hidden="true" />
            {site.replyPromise}
          </p>
          <div className="hidden items-center gap-5 md:flex">
            <a
              href={`mailto:${site.email}`}
              className="flex items-center gap-1.5 link-underline hover:text-ink"
            >
              <Mail className="size-3.5 text-burgundy" aria-hidden="true" />
              {site.email}
            </a>
            <a
              href={site.phoneHref}
              className="flex items-center gap-1.5 link-underline hover:text-ink"
            >
              <Phone className="size-3.5 text-burgundy" aria-hidden="true" />
              {site.phone}
            </a>
          </div>
        </div>
      </div>

      {/* ── Main bar ── */}
      <div
        className={cn(
          "relative h-[var(--header-h)] transition-[background-color,box-shadow,border-color] duration-500",
          scrolled || open
            ? "border-b border-line/80 shadow-[0_8px_30px_-18px_rgb(78_16_39/0.35)] glass"
            : "border-b border-transparent bg-transparent",
        )}
      >
        <nav
          aria-label="Main"
          className="container-page flex h-full items-center justify-between gap-6"
        >
          <Link href="/" className="rounded-lg">
            <Logo />
            <span className="sr-only"> home</span>
          </Link>

          <ul className="hidden items-center gap-1 lg:flex">
            <li>
              <MenuTrigger
                id="services"
                label="Services"
                open={open}
                setOpen={setOpen}
                active={isActive("/services")}
              >
                <ServicesMega onNavigate={() => setOpen(null)} />
              </MenuTrigger>
            </li>
            {mainNav.map((item) =>
              "children" in item ? (
                <li key={item.label}>
                  <MenuTrigger
                    id={item.label}
                    label={item.label}
                    open={open}
                    setOpen={setOpen}
                    active={item.children.some((c) => isActive(c.href))}
                    small
                  >
                    <ul className="grid gap-1 p-2">
                      {item.children.map((c) => (
                        <li key={c.href}>
                          <Link
                            href={c.href}
                            onClick={() => setOpen(null)}
                            className="flex items-center justify-between rounded-xl px-4 py-3 text-[0.95rem] font-medium text-ink transition-colors hover:bg-sand"
                          >
                            {c.label}
                            <ArrowRight className="size-4 text-burgundy" aria-hidden="true" />
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </MenuTrigger>
                </li>
              ) : (
                <li key={item.href}>
                  <NavItem href={item.href} active={isActive(item.href)}>
                    {item.label}
                  </NavItem>
                </li>
              ),
            )}
          </ul>

          <div className="flex items-center gap-2">
            <Magnetic className="hidden sm:inline-flex">
              <Button asChild size="sm">
                <Link href="/get-a-quote">
                  Start Your Project
                  <ArrowUpRight className="size-4 transition-transform duration-300 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
                </Link>
              </Button>
            </Magnetic>
            <MobileMenu />
          </div>
        </nav>
      </div>
    </motion.header>
  );
}

function NavItem({
  href,
  active,
  children,
}: {
  href: string;
  active: boolean;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      aria-current={active ? "page" : undefined}
      className={cn(
        "relative inline-flex h-11 items-center rounded-full px-4 text-[0.95rem] font-medium transition-colors",
        active ? "text-burgundy" : "text-ink hover:text-burgundy",
      )}
    >
      {children}
      {active && (
        <motion.span
          layoutId="nav-dot"
          className="absolute bottom-1.5 left-1/2 size-1 -translate-x-1/2 rounded-full bg-orange"
        />
      )}
    </Link>
  );
}

type TriggerProps = {
  id: string;
  label: string;
  open: string | null;
  setOpen: (v: string | null) => void;
  active: boolean;
  small?: boolean;
  children: React.ReactNode;
};

/** Disclosure-pattern dropdown: click/Enter toggles, hover opens (with intent delay), Esc closes. */
function MenuTrigger({ id, label, open, setOpen, active, small, children }: TriggerProps) {
  const isOpen = open === id;
  const panelId = useId();
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const btnRef = useRef<HTMLButtonElement>(null);

  const enter = () => {
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setOpen(id), 80);
  };
  const leave = () => {
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setOpen(null), 160);
  };

  return (
    <div
      onPointerEnter={(e) => e.pointerType === "mouse" && enter()}
      onPointerLeave={(e) => e.pointerType === "mouse" && leave()}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node)) setOpen(null);
      }}
      onKeyDown={(e) => {
        if (e.key === "Escape" && isOpen) {
          e.stopPropagation();
          setOpen(null);
          btnRef.current?.focus();
        }
      }}
    >
      <button
        ref={btnRef}
        type="button"
        aria-expanded={isOpen}
        aria-controls={panelId}
        onClick={() => setOpen(isOpen ? null : id)}
        className={cn(
          "inline-flex h-11 items-center gap-1 rounded-full px-4 text-[0.95rem] font-medium transition-colors",
          active || isOpen ? "text-burgundy" : "text-ink hover:text-burgundy",
        )}
      >
        {label}
        <ChevronDown
          className={cn("size-4 transition-transform duration-300", isOpen && "rotate-180")}
          aria-hidden="true"
        />
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            id={panelId}
            initial={{ opacity: 0, y: 10, filter: "blur(4px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            exit={{ opacity: 0, y: 6, filter: "blur(4px)" }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className={cn(
              "absolute top-[calc(100%-6px)] z-10",
              small
                ? "w-64 -translate-x-6"
                : "inset-x-0 mx-auto w-full max-w-[1200px] px-4 md:px-8",
            )}
          >
            <div className="overflow-hidden rounded-[var(--radius-card)] border border-line bg-ivory shadow-lift">
              {children}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function ServicesMega({ onNavigate }: { onNavigate: () => void }) {
  return (
    <div className="grid grid-cols-[1fr_1fr_1fr_0.9fr]">
      {serviceGroups.map((g) => (
        <div key={g.id} className="border-r border-line p-6">
          <p className="eyebrow">{g.label}</p>
          <p className="mt-1 text-sm text-slate">{g.blurb}</p>
          <ul className="mt-5 grid gap-1">
            {services
              .filter((s) => s.group === g.id)
              .map((s) => (
                <li key={s.slug}>
                  <Link
                    href={`/services/${s.slug}`}
                    onClick={onNavigate}
                    className="group flex gap-3 rounded-2xl p-3 transition-colors hover:bg-milk"
                  >
                    <span className="grid size-10 shrink-0 place-items-center rounded-xl border border-line bg-milk text-burgundy transition-colors duration-300 group-hover:border-burgundy group-hover:bg-burgundy group-hover:text-white">
                      <ServiceIcon name={s.icon} className="size-[18px]" />
                    </span>
                    <span>
                      <span className="block font-display font-semibold text-ink">{s.title}</span>
                      <span className="mt-0.5 block text-sm leading-snug text-slate">
                        {s.tagline}
                      </span>
                    </span>
                  </Link>
                </li>
              ))}
          </ul>
        </div>
      ))}
      <div className="on-dark relative flex flex-col justify-between overflow-hidden bg-burgundy-deep p-6 text-white">
        <div
          aria-hidden="true"
          className="absolute -top-20 -right-16 size-56 rounded-full bg-orange/30 blur-3xl"
        />
        <div className="relative">
          <p className="font-display text-xl leading-tight font-semibold text-white">
            Not sure what you need yet?
          </p>
          <p className="mt-2 text-sm text-mauve">
            Book a free 30-minute call. We&apos;ll map your idea to the right product, stack and
            budget.
          </p>
        </div>
        <Button asChild variant="light" size="sm" className="relative mt-6 self-start">
          <Link href="/contact#book" onClick={onNavigate}>
            Book a free call <ArrowRight className="size-4" />
          </Link>
        </Button>
      </div>
    </div>
  );
}
