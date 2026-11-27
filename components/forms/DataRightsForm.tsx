"use client";

import Link from "next/link";
import { useCallback, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2, Loader2, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Honeypot, SelectField, TextAreaField, TextField } from "@/components/forms/Field";
import { Turnstile } from "@/components/forms/Turnstile";
import { dataRequestSchema, requestTypes, type DataRequestInput } from "@/lib/forms/schemas";
import { submitForm } from "@/lib/forms/post";

/** Data Principal rights request form (access / correction / erasure / withdraw / nominate / grievance). */
export function DataRightsForm() {
  const [done, setDone] = useState<string | null>(null);
  const [serverError, setServerError] = useState<string | null>(null);
  const {
    register,
    handleSubmit,
    setValue,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<DataRequestInput>({ resolver: zodResolver(dataRequestSchema) });
  const onToken = useCallback((t: string) => setValue("turnstileToken", t), [setValue]);

  const onSubmit = handleSubmit(async (v) => {
    setServerError(null);
    const res = await submitForm("/api/data-request", v, setError);
    if (res.ok) setDone(res.ref?.slice(0, 8).toUpperCase() ?? "RECEIVED");
    else setServerError(res.error ?? null);
  });

  if (done) {
    return (
      <div
        role="status"
        className="not-prose rounded-[var(--radius-card)] border border-line bg-ivory p-8 text-center"
      >
        <CheckCircle2 className="mx-auto size-10 text-burgundy" aria-hidden="true" />
        <p className="mt-4 font-display text-xl font-semibold">Request received</p>
        <p className="mt-2 text-slate">
          Your reference is <strong className="font-mono text-ink">{done}</strong>. We&apos;ve
          emailed you a confirmation. We may ask you to verify your identity before acting on the
          request.
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={onSubmit}
      noValidate
      className="not-prose relative my-8 grid gap-5 rounded-[var(--radius-card)] border border-line bg-ivory p-6 md:p-8"
    >
      <p className="font-display text-xl font-semibold">Data Rights Request form</p>
      <SelectField
        label="What would you like to do?"
        required
        options={requestTypes}
        error={errors.requestType?.message}
        {...register("requestType")}
      />
      <SelectField
        label="I am making this request for"
        required
        options={["Myself", "Nominee", "Parent / lawful guardian", "Authorised representative"]}
        error={errors.relationship?.message}
        {...register("relationship")}
      />
      <div className="grid gap-5 sm:grid-cols-2">
        <TextField
          label="Full name"
          required
          autoComplete="name"
          error={errors.name?.message}
          {...register("name")}
        />
        <TextField
          label="Email used with us"
          required
          type="email"
          autoComplete="email"
          error={errors.email?.message}
          {...register("email")}
        />
        <TextField
          label="Phone"
          type="tel"
          autoComplete="tel"
          error={errors.phone?.message}
          {...register("phone")}
          className="sm:col-span-2"
        />
      </div>
      <TextAreaField
        label="Details of your request"
        required
        rows={5}
        hint="e.g. which data, which form or service, and what you'd like corrected. Please don't include ID documents here; we'll ask securely if needed."
        error={errors.details?.message}
        {...register("details")}
      />
      <Honeypot {...register("website")} />
      <div className="rounded-2xl border border-line bg-milk p-4 text-[0.8rem] leading-relaxed text-slate">
        <strong className="text-ink">Privacy notice:</strong> we collect the details above only to
        verify your identity and handle this request, and keep a record of it for 3 years to show
        how we handled it. See our{" "}
        <Link href="/legal/privacy-policy" className="underline underline-offset-2">
          Privacy Policy
        </Link>
        .
      </div>
      <label className="flex cursor-pointer items-start gap-3 text-sm">
        <input
          type="checkbox"
          className="mt-0.5 size-5 shrink-0 accent-burgundy"
          aria-invalid={!!errors.consent || undefined}
          {...register("consent")}
        />
        <span>
          I consent to Cognibrisk processing these details to handle my request.{" "}
          <span className="text-[#B42318]" aria-hidden="true">
            *
          </span>
        </span>
      </label>
      {errors.consent && (
        <p role="alert" className="-mt-3 ml-8 text-xs font-medium text-[#B42318]">
          {errors.consent.message}
        </p>
      )}
      <Turnstile onToken={onToken} />
      {serverError && (
        <p
          role="alert"
          className="rounded-xl bg-[#FEF3F2] px-4 py-3 text-sm font-medium text-[#B42318]"
        >
          {serverError}
        </p>
      )}
      <Button type="submit" disabled={isSubmitting} className="justify-self-start">
        {isSubmitting ? (
          <Loader2 className="size-4 animate-spin" aria-hidden="true" />
        ) : (
          <Send className="size-4" />
        )}
        Submit request
      </Button>
    </form>
  );
}
