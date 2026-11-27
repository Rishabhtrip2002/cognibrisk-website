"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

const ONE_SHOT = "[data-reveal]:not(.is-in), [data-split]:not(.is-in)";
const LOOPS = "[data-loop]";

/**
 * One IntersectionObserver for the whole page:
 *  - [data-reveal] / [data-split]: add .is-in once (CSS handles the animation)
 *  - [data-loop]: toggle .is-in so infinite decorative animations pause off-screen
 */
export function RevealObserver() {
  const pathname = usePathname();

  useEffect(() => {
    const once = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add("is-in");
            once.unobserve(e.target);
          }
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.12 },
    );
    const loop = new IntersectionObserver((entries) => {
      for (const e of entries) e.target.classList.toggle("is-in", e.isIntersecting);
    });

    const scan = () => {
      document.querySelectorAll(ONE_SHOT).forEach((el) => once.observe(el));
      document.querySelectorAll(LOOPS).forEach((el) => loop.observe(el));
    };
    scan();
    // Catch elements mounted later (lazy sections, client-only components)
    const mo = new MutationObserver(scan);
    mo.observe(document.body, { childList: true, subtree: true });

    return () => {
      once.disconnect();
      loop.disconnect();
      mo.disconnect();
    };
  }, [pathname]);

  return null;
}
