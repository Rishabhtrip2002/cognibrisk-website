"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Bot, SendHorizontal } from "lucide-react";

const script = [
  { from: "user", text: "Hi! Do you deliver to Pune, and how fast?" },
  {
    from: "bot",
    text: "Yes 🙌 Pune orders arrive in 1–2 days. Want me to check stock for a product?",
  },
  { from: "user", text: "The linen kurta in olive, size M." },
  { from: "bot", text: "In stock! I can reserve it and send a payment link on WhatsApp. Shall I?" },
] as const;

/** Scripted chatbot UI mock. Plays when in view; static full transcript with reduced motion. */
export function ChatDemo() {
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(0);
  const [typing, setTyping] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const timers: ReturnType<typeof setTimeout>[] = [];
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      timers.push(setTimeout(() => setShown(script.length), 0));
      return () => timers.forEach(clearTimeout);
    }
    let started = false;
    const play = () => {
      let t = 300;
      setShown(0);
      script.forEach((m, i) => {
        if (m.from === "bot") {
          timers.push(setTimeout(() => setTyping(true), t));
          t += 1100;
        }
        timers.push(
          setTimeout(() => {
            setTyping(false);
            setShown(i + 1);
          }, t),
        );
        t += 1300;
      });
      timers.push(setTimeout(play, t + 3500));
    };
    const io = new IntersectionObserver(([e]) => {
      if (e?.isIntersecting && !started) {
        started = true;
        play();
      }
    });
    io.observe(el);
    return () => {
      io.disconnect();
      timers.forEach(clearTimeout);
    };
  }, []);

  return (
    <div ref={ref} className="flex h-full flex-col">
      <p className="sr-only">
        Demo conversation: a shopper asks about delivery to Pune and stock for a kurta; the AI
        assistant confirms delivery in 1–2 days, confirms stock and offers a WhatsApp payment link.
      </p>
      <div aria-hidden="true" className="flex items-center gap-3 border-b border-line pb-4">
        <span className="grid size-9 place-items-center rounded-full bg-gradient-to-br from-sky to-sky-ink text-white">
          <Bot className="size-4" />
        </span>
        <div>
          <p className="font-display text-sm font-semibold">Store Assistant</p>
          <p className="flex items-center gap-1.5 text-xs text-slate">
            <span className="size-1.5 rounded-full bg-emerald-500" /> Online · replies instantly
          </p>
        </div>
      </div>

      <div
        aria-hidden="true"
        className="flex min-h-[248px] flex-1 flex-col justify-end gap-2.5 py-4"
      >
        <AnimatePresence initial={false}>
          {script.slice(0, shown).map((m, i) => (
            <motion.p
              key={`${i}-${m.text}`}
              initial={{ opacity: 0, y: 10, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className={
                m.from === "user"
                  ? "max-w-[85%] self-end rounded-2xl rounded-br-md bg-burgundy px-4 py-2.5 text-sm text-white"
                  : "max-w-[85%] self-start rounded-2xl rounded-bl-md border border-line bg-milk px-4 py-2.5 text-sm text-ink"
              }
            >
              {m.text}
            </motion.p>
          ))}
          {typing && (
            <motion.span
              key="typing"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex gap-1 self-start rounded-2xl rounded-bl-md border border-line bg-milk px-4 py-3"
            >
              {[0, 1, 2].map((d) => (
                <span
                  key={d}
                  className="size-1.5 animate-[typing-dot_1s_ease-in-out_infinite] rounded-full bg-slate"
                  style={{ animationDelay: `${d * 0.15}s` }}
                />
              ))}
            </motion.span>
          )}
        </AnimatePresence>
      </div>

      <div
        aria-hidden="true"
        className="flex items-center gap-2 rounded-full border border-line bg-milk py-1.5 pr-1.5 pl-4"
      >
        <span className="flex-1 text-sm text-slate">Ask anything…</span>
        <span className="grid size-8 place-items-center rounded-full bg-orange text-ink">
          <SendHorizontal className="size-4" />
        </span>
      </div>
    </div>
  );
}
