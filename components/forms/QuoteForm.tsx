"use client";

import { useCallback, useRef, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { useForm, useWatch, type FieldPath } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowLeft, ArrowRight, Check, Loader2, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ServiceIcon } from "@/components/brand/ServiceIcon";
import { ConsentFields } from "@/components/forms/ConsentFields";
import { Honeypot, TextAreaField, TextField } from "@/components/forms/Field";
import { Turnstile } from "@/components/forms/Turnstile";
import { budgets, models, quoteSchema, timelines, type QuoteInput } from "@/lib/forms/schemas";
import { submitForm } from "@/lib/forms/post";
import { services } from "@/lib/site";
import { cn } from "@/lib/utils";

const steps: { title: string; blurb: string; fields: FieldPath<QuoteInput>[] }[] = [
  { title: "What do you need?", blurb: "Pick one or more services.", fields: ["services"] },
  {
    title: "What's your budget?",
    blurb: "A range is fine. It helps us suggest the right scope.",
    fields: ["budget", "model"],
  },
  {
    title: "When do you need it?",
    blurb: "And where are you today?",
    fields: ["timeline", "stage"],
  },
  {
    title: "Tell us about the project",
    blurb: "Goals, users, must-have features, links.",
    fields: ["summary"],
  },
  {
    title: "Where should we send your quote?",
    blurb: "We reply within 24 hours.",
    fields: ["name", "email", "phone", "company", "country", "consent", "ageConfirmed"],
  },
];

const stages = ["Idea", "Designs ready", "Existing product", "Rebuild / migration"] as const;

/** Card-style radio/checkbox option. Native input stays in the DOM for keyboard + screen readers. */
function Choice({
  type,
  checked,
  label,
  children,
  ...input
}: React.ComponentProps<"input"> & {
  type: "radio" | "checkbox";
  checked?: boolean;
  label: string;
  children?: React.ReactNode;
}) {
  return (
    <label
      className={cn(
        "group relative flex min-h-14 cursor-pointer items-center gap-3 rounded-2xl border bg-ivory p-4 transition-[border-color,box-shadow,background-color] duration-200 has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-sky-ink has-[:focus-visible]:ring-offset-2",
        checked
          ? "border-burgundy bg-[#FBF5F7] shadow-[0_0_0_1px_var(--burgundy)]"
          : "border-line hover:border-burgundy/40",
      )}
    >
      <input type={type} className="peer sr-only" checked={checked} {...input} />
      {children}
      <span className="flex-1 text-[0.95rem] font-medium">{label}</span>
      <span
        aria-hidden="true"
        className={cn(
          "grid size-6 shrink-0 place-items-center border-2 transition-colors",
          type === "radio" ? "rounded-full" : "rounded-md",
          checked ? "border-burgundy bg-burgundy text-white" : "border-line",
        )}
      >
        {checked && <Check className="size-3.5" strokeWidth={3} />}
      </span>
    </label>
  );
}

export function QuoteForm() {
  const router = useRouter();
  const params = useSearchParams();
  const reduced = useReducedMotion();
  const [step, setStep] = useState(0);
  const [dir, setDir] = useState(1);
  const [serverError, setServerError] = useState<string | null>(null);
  const heading = useRef<HTMLHeadingElement>(null);

  const presetService = params.get("service");
  const presetModel = params.get("model");

  const {
    register,
    handleSubmit,
    control,
    trigger,
    setValue,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<QuoteInput>({
    resolver: zodResolver(quoteSchema),
    defaultValues: {
      services: services.some((s) => s.slug === presetService) ? [presetService!] : [],
      model: (models as readonly string[]).includes(presetModel ?? "")
        ? (presetModel as QuoteInput["model"])
        : undefined,
      marketingOptIn: false,
    },
    mode: "onTouched",
  });

  const chosen = useWatch({ control, name: "services" }) ?? [];
  const budget = useWatch({ control, name: "budget" });
  const model = useWatch({ control, name: "model" });
  const timeline = useWatch({ control, name: "timeline" });
  const stage = useWatch({ control, name: "stage" });
  const onToken = useCallback((t: string) => setValue("turnstileToken", t), [setValue]);

  // Focus moves to the new step's heading in AnimatePresence's onExitComplete (below), i.e. only
  // once the next step has actually mounted, so keyboard & screen-reader users land in it.
  const next = async () => {
    const ok = await trigger(steps[step]!.fields, { shouldFocus: true });
    if (!ok) return;
    setDir(1);
    setStep((s) => Math.min(s + 1, steps.length - 1));
  };
  const back = () => {
    setDir(-1);
    setStep((s) => Math.max(0, s - 1));
  };

  const onSubmit = handleSubmit(
    async (values) => {
      setServerError(null);
      const res = await submitForm("/api/quote", values, setError);
      if (res.ok) router.push("/thank-you?type=quote");
      else setServerError(res.error ?? null);
    },
    (errs) => {
      // jump back to the first step that has an error
      const idx = steps.findIndex((s) => s.fields.some((f) => f.split(".")[0]! in errs));
      if (idx >= 0 && idx !== step) setStep(idx);
    },
  );

  const toggleService = (slug: string) => {
    const set = new Set(chosen);
    if (set.has(slug)) set.delete(slug);
    else set.add(slug);
    setValue("services", [...set], { shouldValidate: true });
  };

  const isLast = step === steps.length - 1;
  const s = steps[step]!;

  return (
    <form onSubmit={onSubmit} noValidate className="relative">
      {/* progress */}
      <div className="mb-8">
        <div className="flex items-center justify-between text-sm">
          <p className="font-semibold text-burgundy" aria-live="polite">
            Step {step + 1} of {steps.length}
          </p>
          <p className="text-slate">{Math.round(((step + 1) / steps.length) * 100)}% complete</p>
        </div>
        <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-sand" aria-hidden="true">
          <motion.div
            className="h-full rounded-full bg-gradient-to-r from-burgundy to-orange"
            animate={{ width: `${((step + 1) / steps.length) * 100}%` }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          />
        </div>
        <ol className="mt-4 hidden gap-2 sm:flex" aria-label="Steps">
          {steps.map((x, i) => (
            <li
              key={x.title}
              className={cn("flex-1 text-xs", i <= step ? "text-ink" : "text-slate")}
              aria-current={i === step ? "step" : undefined}
            >
              {i + 1}. {["Services", "Budget", "Timeline", "Details", "Contact"][i]}
            </li>
          ))}
        </ol>
      </div>

      <AnimatePresence
        mode="wait"
        custom={dir}
        initial={false}
        onExitComplete={() => heading.current?.focus()}
      >
        <motion.fieldset
          key={step}
          custom={dir}
          initial={reduced ? false : { opacity: 0, x: dir * 32 }}
          animate={{ opacity: 1, x: 0 }}
          exit={reduced ? { opacity: 0 } : { opacity: 0, x: dir * -32 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="min-w-0"
        >
          <legend className="contents">
            <h2 ref={heading} tabIndex={-1} className="text-h3 outline-none">
              {s.title}
            </h2>
          </legend>
          <p className="mt-2 mb-6 text-slate">{s.blurb}</p>

          {step === 0 && (
            <div
              role="group"
              aria-label="Services"
              aria-describedby={errors.services ? "err-services" : undefined}
            >
              <div className="grid gap-3 sm:grid-cols-2">
                {services.map((x) => (
                  <Choice
                    key={x.slug}
                    type="checkbox"
                    label={x.title}
                    checked={chosen.includes(x.slug)}
                    onChange={() => toggleService(x.slug)}
                    value={x.slug}
                  >
                    <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-sand text-burgundy">
                      <ServiceIcon name={x.icon} className="size-4" />
                    </span>
                  </Choice>
                ))}
              </div>
              {errors.services && (
                <p
                  id="err-services"
                  role="alert"
                  className="mt-3 text-sm font-medium text-[#B42318]"
                >
                  {errors.services.message}
                </p>
              )}
            </div>
          )}

          {step === 1 && (
            <div className="grid gap-8">
              <div
                role="radiogroup"
                aria-label="Budget"
                aria-describedby={errors.budget ? "err-budget" : undefined}
              >
                <div className="grid gap-3 sm:grid-cols-2">
                  {budgets.map((b) => (
                    <Choice
                      key={b}
                      type="radio"
                      label={b}
                      value={b}
                      checked={budget === b}
                      {...register("budget")}
                    />
                  ))}
                </div>
                {errors.budget && (
                  <p
                    id="err-budget"
                    role="alert"
                    className="mt-3 text-sm font-medium text-[#B42318]"
                  >
                    {errors.budget.message}
                  </p>
                )}
              </div>
              <div role="radiogroup" aria-labelledby="model-label">
                <p id="model-label" className="mb-3 text-sm font-semibold">
                  Preferred engagement model{" "}
                  <span className="font-normal text-slate">(optional)</span>
                </p>
                <div className="grid gap-3 sm:grid-cols-2">
                  {models.map((m) => (
                    <Choice
                      key={m}
                      type="radio"
                      label={m}
                      value={m}
                      checked={model === m}
                      {...register("model")}
                    />
                  ))}
                </div>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="grid gap-8">
              <div
                role="radiogroup"
                aria-label="Timeline"
                aria-describedby={errors.timeline ? "err-timeline" : undefined}
              >
                <div className="grid gap-3 sm:grid-cols-2">
                  {timelines.map((t) => (
                    <Choice
                      key={t}
                      type="radio"
                      label={t}
                      value={t}
                      checked={timeline === t}
                      {...register("timeline")}
                    />
                  ))}
                </div>
                {errors.timeline && (
                  <p
                    id="err-timeline"
                    role="alert"
                    className="mt-3 text-sm font-medium text-[#B42318]"
                  >
                    {errors.timeline.message}
                  </p>
                )}
              </div>
              <div role="radiogroup" aria-labelledby="stage-label">
                <p id="stage-label" className="mb-3 text-sm font-semibold">
                  Project stage <span className="font-normal text-slate">(optional)</span>
                </p>
                <div className="grid gap-3 sm:grid-cols-2">
                  {stages.map((x) => (
                    <Choice
                      key={x}
                      type="radio"
                      label={x}
                      value={x}
                      checked={stage === x}
                      {...register("stage")}
                    />
                  ))}
                </div>
              </div>
            </div>
          )}

          {step === 3 && (
            <TextAreaField
              label="Project summary"
              required
              rows={8}
              placeholder="e.g. A Flutter app for our 40 clinics so patients can book, pay and video-consult. We have Figma designs and an existing API."
              hint="Don't share passwords or confidential personal data here. We can sign an NDA first."
              error={errors.summary?.message}
              {...register("summary")}
            />
          )}

          {step === 4 && (
            <div className="grid gap-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <TextField
                  label="Full name"
                  required
                  autoComplete="name"
                  error={errors.name?.message}
                  {...register("name")}
                />
                <TextField
                  label="Work email"
                  required
                  type="email"
                  autoComplete="email"
                  error={errors.email?.message}
                  {...register("email")}
                />
                <TextField
                  label="Phone / WhatsApp"
                  type="tel"
                  autoComplete="tel"
                  error={errors.phone?.message}
                  {...register("phone")}
                />
                <TextField
                  label="Company"
                  autoComplete="organization"
                  error={errors.company?.message}
                  {...register("company")}
                />
                <TextField
                  label="Country"
                  autoComplete="country-name"
                  error={errors.country?.message}
                  {...register("country")}
                  className="sm:col-span-2"
                />
              </div>
              <ConsentFields
                dataItems={[
                  "services, budget, timeline and project details",
                  "name",
                  "email",
                  "phone, company and country (optional)",
                ]}
                purpose="To prepare and send your quote and discuss your project with you."
                retention="Up to 24 months after our last contact, then deleted, unless you become a client."
                consentProps={register("consent")}
                ageProps={register("ageConfirmed")}
                marketingProps={register("marketingOptIn")}
                errors={{
                  consent: errors.consent?.message,
                  ageConfirmed: errors.ageConfirmed?.message,
                }}
              />
              <Turnstile onToken={onToken} />
            </div>
          )}
        </motion.fieldset>
      </AnimatePresence>

      <Honeypot {...register("website")} />

      {serverError && (
        <p
          role="alert"
          className="mt-6 rounded-xl bg-[#FEF3F2] px-4 py-3 text-sm font-medium text-[#B42318]"
        >
          {serverError}
        </p>
      )}

      <div className="mt-10 flex items-center justify-between gap-3 border-t border-line pt-6">
        <Button
          type="button"
          variant="ghost"
          onClick={back}
          disabled={step === 0}
          className={cn(step === 0 && "invisible")}
        >
          <ArrowLeft className="size-4" /> Back
        </Button>
        {isLast ? (
          <Button type="submit" size="lg" disabled={isSubmitting}>
            {isSubmitting ? (
              <Loader2 className="size-5 animate-spin" aria-hidden="true" />
            ) : (
              <Send className="size-5" />
            )}
            {isSubmitting ? "Sending…" : "Get my quote"}
          </Button>
        ) : (
          <Button type="button" size="lg" onClick={next}>
            Continue <ArrowRight className="size-5" />
          </Button>
        )}
      </div>
    </form>
  );
}
