"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Mail, Phone, X } from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import { ServiceIcon } from "@/components/brand/ServiceIcon";
import { Button } from "@/components/ui/button";
import { getLenis } from "@/components/animations/SmoothScroll";
import { mainNav, services, site } from "@/lib/site";

const ease = [0.16, 1, 0.3, 1] as const;

export function MobileMenu() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  const [prevPath, setPrevPath] = useState(pathname);
  if (prevPath !== pathname) {
    setPrevPath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    const lenis = getLenis();
    if (open) lenis?.stop();
    else lenis?.start();
  }, [open]);

  const links = mainNav.flatMap((i) => ("children" in i ? i.children : [i]));

  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Trigger asChild>
        <button
          type="button"
          className="relative grid size-11 place-items-center rounded-full border border-line bg-ivory lg:hidden"
          aria-label="Open menu"
        >
          <span aria-hidden="true" className="flex w-5 flex-col gap-[5px]">
            <span className="h-[2px] w-full rounded bg-ink" />
            <span className="h-[2px] w-3/4 rounded bg-ink" />
          </span>
        </button>
      </Dialog.Trigger>

      <AnimatePresence>
        {open && (
          <Dialog.Portal forceMount>
            <Dialog.Content forceMount asChild aria-describedby={undefined}>
              <motion.div
                className="fixed inset-0 z-[80] flex flex-col overflow-hidden bg-milk"
                initial={{ clipPath: "circle(0% at calc(100% - 40px) 56px)" }}
                animate={{ clipPath: "circle(150% at calc(100% - 40px) 56px)" }}
                exit={{ clipPath: "circle(0% at calc(100% - 40px) 56px)" }}
                transition={{ duration: 0.7, ease }}
              >
                <Dialog.Title className="sr-only">Site menu</Dialog.Title>
                <div className="container-page flex h-[var(--header-h)] shrink-0 items-center justify-between">
                  <Logo />
                  <Dialog.Close asChild>
                    <button
                      type="button"
                      className="grid size-11 place-items-center rounded-full border border-line bg-ivory"
                      aria-label="Close menu"
                    >
                      <X className="size-5" aria-hidden="true" />
                    </button>
                  </Dialog.Close>
                </div>

                <div data-lenis-prevent className="container-page flex-1 overflow-y-auto pb-10">
                  <p className="mt-4 eyebrow">Services</p>
                  <ul className="mt-3 grid gap-1">
                    {services.map((s, i) => (
                      <motion.li
                        key={s.slug}
                        initial={{ opacity: 0, y: 16 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.15 + i * 0.04, duration: 0.5, ease }}
                      >
                        <Link
                          href={`/services/${s.slug}`}
                          className="flex min-h-12 items-center gap-3 rounded-2xl px-2 py-2 active:bg-sand"
                        >
                          <span className="grid size-9 place-items-center rounded-xl bg-ivory text-burgundy shadow-soft">
                            <ServiceIcon name={s.icon} className="size-4" />
                          </span>
                          <span className="font-display text-lg font-medium">{s.title}</span>
                        </Link>
                      </motion.li>
                    ))}
                  </ul>

                  <div className="my-6 h-px bg-line" />

                  <ul className="grid gap-1">
                    {links.map((l, i) => (
                      <motion.li
                        key={l.href}
                        initial={{ opacity: 0, y: 16 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3 + i * 0.04, duration: 0.5, ease }}
                      >
                        <Link
                          href={l.href}
                          aria-current={pathname === l.href ? "page" : undefined}
                          className="flex min-h-12 items-center justify-between font-display text-[1.75rem] font-semibold tracking-tight aria-[current=page]:text-burgundy"
                        >
                          {l.label}
                          <ArrowUpRight className="size-5 text-burgundy" aria-hidden="true" />
                        </Link>
                      </motion.li>
                    ))}
                  </ul>

                  <Button asChild size="lg" className="mt-8 w-full">
                    <Link href="/get-a-quote">Start Your Project</Link>
                  </Button>

                  <div className="mt-8 grid gap-3 text-sm text-slate">
                    <p>{site.replyPromise}</p>
                    <a
                      href={`mailto:${site.email}`}
                      className="flex min-h-11 items-center gap-2 text-ink"
                    >
                      <Mail className="size-4 text-burgundy" aria-hidden="true" /> {site.email}
                    </a>
                    <div className="flex flex-col gap-1.5">
                      {site.phones.map((p) => (
                        <a
                          key={p.href}
                          href={p.href}
                          className="flex min-h-9 items-center gap-2 text-ink"
                        >
                          <Phone className="size-4 shrink-0 text-burgundy" aria-hidden="true" />
                          {p.label}
                        </a>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            </Dialog.Content>
          </Dialog.Portal>
        )}
      </AnimatePresence>
    </Dialog.Root>
  );
}
