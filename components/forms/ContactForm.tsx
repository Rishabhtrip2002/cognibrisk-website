"use client";

import { useCallback, useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowUpRight, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ConsentFields } from "@/components/forms/ConsentFields";
import { Honeypot, SelectField, TextAreaField, TextField } from "@/components/forms/Field";
import { Turnstile } from "@/components/forms/Turnstile";
import { contactSchema, type ContactInput } from "@/lib/forms/schemas";
import { submitForm } from "@/lib/forms/post";
import { services } from "@/lib/site";

export function ContactForm() {
  const router = useRouter();
  const [serverError, setServerError] = useState<string | null>(null);
  const {
    register,
    handleSubmit,
    setValue,
    setError,
    setFocus,
    formState: { errors, isSubmitting },
  } = useForm<ContactInput>({
    resolver: zodResolver(contactSchema),
    defaultValues: { marketingOptIn: false },
    shouldFocusError: true,
  });
  const onToken = useCallback((t: string) => setValue("turnstileToken", t), [setValue]);

  const onSubmit = handleSubmit(async (values) => {
    setServerError(null);
    const res = await submitForm("/api/contact", values, setError);
    if (res.ok) router.push("/thank-you?type=contact");
    else {
      setServerError(res.error ?? null);
      setFocus("name");
    }
  });

  return (
    <form
      onSubmit={onSubmit}
      noValidate
      className="relative grid gap-5"
      aria-describedby={serverError ? "contact-error" : undefined}
    >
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
      </div>
      <SelectField
        label="What can we help with?"
        options={[
          ...services.map((s) => ({ value: s.slug, label: s.title })),
          { value: "other", label: "Something else" },
        ]}
        error={errors.service?.message}
        {...register("service")}
      />
      <TextAreaField
        label="Tell us about your project"
        required
        placeholder="Goals, timeline, budget range, links… whatever helps."
        error={errors.message?.message}
        {...register("message")}
      />
      <Honeypot {...register("website")} />

      <ConsentFields
        dataItems={["name", "email", "phone (optional)", "company (optional)", "your message"]}
        purpose="To reply to your enquiry and, if you ask, prepare a proposal."
        retention="Up to 24 months after our last contact, then deleted, unless you become a client."
        consentProps={register("consent")}
        ageProps={register("ageConfirmed")}
        marketingProps={register("marketingOptIn")}
        errors={{ consent: errors.consent?.message, ageConfirmed: errors.ageConfirmed?.message }}
      />
      <Turnstile onToken={onToken} />

      {serverError && (
        <p
          id="contact-error"
          role="alert"
          className="rounded-xl bg-[#FEF3F2] px-4 py-3 text-sm font-medium text-[#B42318]"
        >
          {serverError}
        </p>
      )}
      <Button type="submit" size="lg" disabled={isSubmitting} className="justify-self-start">
        {isSubmitting ? <Loader2 className="size-5 animate-spin" aria-hidden="true" /> : null}
        {isSubmitting ? "Sending…" : "Send message"}
        {!isSubmitting && <ArrowUpRight className="size-5" />}
      </Button>
    </form>
  );
}
