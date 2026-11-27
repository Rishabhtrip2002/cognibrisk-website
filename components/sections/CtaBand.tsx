import Link from "next/link";
import { ArrowUpRight, CalendarDays } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Magnetic } from "@/components/animations/Magnetic";
import { SplitText } from "@/components/animations/SplitText";
import { site } from "@/lib/site";

export function CtaBand({
  title = "Have an idea? *Let's build it.*",
  lead = "Tell us what you're planning. You'll get a clear plan, timeline and fixed quote, usually within 48 hours.",
}: {
  title?: string;
  lead?: string;
}) {
  return (
    <section aria-labelledby="cta-title" className="px-3 pb-3 md:px-4 md:pb-4">
      <div className="on-dark relative overflow-hidden rounded-[calc(var(--radius-card)+12px)] bg-burgundy-deep px-6 py-20 text-center md:py-28">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <div className="absolute -top-32 left-1/2 size-[640px] -translate-x-1/2 rounded-full bg-burgundy blur-[110px]" />
          <div className="absolute -bottom-40 left-[15%] size-[420px] rounded-full bg-orange/25 blur-[110px]" />
          <div className="absolute -right-20 bottom-0 size-[360px] rounded-full bg-sky/20 blur-[110px]" />
          <div className="absolute inset-0 [background-image:radial-gradient(circle_at_1px_1px,#fff_1px,transparent_0)] [mask-image:radial-gradient(ellipse_at_center,#000,transparent_70%)] [background-size:28px_28px] opacity-[0.15]" />
        </div>
        <div className="relative mx-auto max-w-3xl">
          <p data-reveal className="eyebrow text-orange">
            {site.replyPromise}
          </p>
          <SplitText
            id="cta-title"
            text={title}
            className="mt-5 text-h1 text-white [&_.text-gradient]:[background-image:linear-gradient(100deg,#F26B3A,#FFB08A,#F26B3A)]"
          />
          <p
            data-reveal
            style={{ ["--d" as string]: 150 }}
            className="mx-auto mt-6 max-w-xl text-lead text-mauve"
          >
            {lead}
          </p>
          <div
            data-reveal
            style={{ ["--d" as string]: 250 }}
            className="mt-10 flex flex-wrap justify-center gap-3"
          >
            <Magnetic>
              <Button asChild size="lg">
                <Link href="/get-a-quote">
                  Start Your Project <ArrowUpRight className="size-5" />
                </Link>
              </Button>
            </Magnetic>
            <Button asChild size="lg" variant="outlineLight">
              <Link href="/contact#book">
                <CalendarDays className="size-5" /> Book a Free 30-min Call
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
