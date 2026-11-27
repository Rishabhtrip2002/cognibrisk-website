"use client";

import { useCallback, useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { FileUp, Loader2, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ConsentFields } from "@/components/forms/ConsentFields";
import { Honeypot, SelectField, TextAreaField, TextField } from "@/components/forms/Field";
import { Turnstile } from "@/components/forms/Turnstile";
import {
  careersSchema,
  RESUME_MAX_BYTES,
  RESUME_TYPES,
  roles,
  type CareersInput,
} from "@/lib/forms/schemas";
import { submitForm } from "@/lib/forms/post";

export function CareersForm({ defaultRole }: { defaultRole?: CareersInput["role"] }) {
  const router = useRouter();
  const [file, setFile] = useState<File | null>(null);
  const [fileError, setFileError] = useState<string | null>(null);
  const [serverError, setServerError] = useState<string | null>(null);
  const {
    register,
    handleSubmit,
    setValue,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<CareersInput>({
    resolver: zodResolver(careersSchema),
    defaultValues: { role: defaultRole, marketingOptIn: false },
  });
  const onToken = useCallback((t: string) => setValue("turnstileToken", t), [setValue]);

  const pickFile = (f: File | undefined) => {
    setFileError(null);
    if (!f) return setFile(null);
    if (!(f.type in RESUME_TYPES)) return setFileError("Only PDF, DOC or DOCX files are accepted.");
    if (f.size > RESUME_MAX_BYTES) return setFileError("Resume must be 5 MB or smaller.");
    setFile(f);
  };

  const onSubmit = handleSubmit(async (values) => {
    setServerError(null);
    if (!file) {
      setFileError("Please attach your resume (PDF, DOC or DOCX).");
      return;
    }
    const fd = new FormData();
    for (const [k, v] of Object.entries(values))
      if (v !== undefined && v !== null) fd.append(k, String(v));
    fd.append("resume", file);
    const res = await submitForm("/api/careers", fd, setError);
    if (res.ok) router.push("/thank-you?type=application");
    else setServerError(res.error ?? null);
  });

  return (
    <form onSubmit={onSubmit} noValidate className="relative grid gap-5">
      <SelectField
        label="Role"
        required
        options={roles}
        error={errors.role?.message}
        {...register("role")}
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
          label="Email"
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
        />
        <SelectField
          label="Experience"
          required
          options={["0–1 years", "1–3 years", "3–5 years", "5–8 years", "8+ years"]}
          error={errors.experience?.message}
          {...register("experience")}
        />
        <TextField
          label="LinkedIn URL"
          type="url"
          placeholder="https://"
          error={errors.linkedin?.message}
          {...register("linkedin")}
        />
        <TextField
          label="Portfolio / GitHub"
          type="url"
          placeholder="https://"
          error={errors.portfolio?.message}
          {...register("portfolio")}
        />
        <SelectField
          label="Notice period"
          required
          options={["Immediate", "15 days", "30 days", "60 days", "90 days"]}
          error={errors.notice?.message}
          {...register("notice")}
          className="sm:col-span-2"
        />
      </div>

      {/* resume upload */}
      <div className="grid gap-1.5">
        <label htmlFor="resume" className="text-sm font-semibold">
          Resume{" "}
          <span className="text-[#B42318]" aria-hidden="true">
            *
          </span>
        </label>
        <label
          htmlFor="resume"
          className="flex cursor-pointer items-center gap-4 rounded-2xl border-2 border-dashed border-line bg-ivory p-5 transition-colors hover:border-burgundy/40 has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-sky-ink"
        >
          <span
            className="grid size-11 shrink-0 place-items-center rounded-xl bg-sand text-burgundy"
            aria-hidden="true"
          >
            <FileUp className="size-5" />
          </span>
          <span className="text-sm">
            <span className="block font-semibold">{file ? file.name : "Choose a file"}</span>
            <span className="text-slate">
              PDF, DOC or DOCX · max 5 MB · stored privately &amp; encrypted
            </span>
          </span>
          <input
            id="resume"
            type="file"
            accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
            className="sr-only"
            aria-invalid={!!(fileError || errors.root) || undefined}
            aria-describedby={fileError ? "resume-error" : undefined}
            onChange={(e) => pickFile(e.target.files?.[0])}
          />
        </label>
        {fileError && (
          <p id="resume-error" role="alert" className="text-xs font-medium text-[#B42318]">
            {fileError}
          </p>
        )}
      </div>

      <TextAreaField
        label="Anything else?"
        rows={4}
        error={errors.message?.message}
        {...register("message")}
      />
      <Honeypot {...register("website")} />

      <ConsentFields
        dataItems={[
          "name",
          "email",
          "phone (optional)",
          "role, experience and notice period",
          "LinkedIn/portfolio links (optional)",
          "your resume",
        ]}
        purpose="To assess your application for this and similar roles at Cognibrisk."
        retention="12 months from submission for future openings, then deleted. Ask us anytime to delete it sooner."
        consentProps={register("consent")}
        ageProps={register("ageConfirmed")}
        errors={{ consent: errors.consent?.message, ageConfirmed: errors.ageConfirmed?.message }}
      />
      <Turnstile onToken={onToken} />

      {serverError && (
        <p
          role="alert"
          className="rounded-xl bg-[#FEF3F2] px-4 py-3 text-sm font-medium text-[#B42318]"
        >
          {serverError}
        </p>
      )}
      <Button type="submit" size="lg" disabled={isSubmitting} className="justify-self-start">
        {isSubmitting ? (
          <Loader2 className="size-5 animate-spin" aria-hidden="true" />
        ) : (
          <Send className="size-5" />
        )}
        {isSubmitting ? "Submitting…" : "Submit application"}
      </Button>
    </form>
  );
}
