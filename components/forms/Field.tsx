"use client";

import { forwardRef, useId, type ComponentProps, type ReactNode } from "react";
import { cn } from "@/lib/utils";

const control =
  "w-full rounded-2xl border border-line bg-ivory px-4 text-[0.95rem] text-ink placeholder:text-slate/70 transition-[border-color,box-shadow] duration-200 hover:border-burgundy/30 focus:border-burgundy focus:shadow-[0_0_0_4px_rgb(122_31_61/0.12)] focus:outline-none aria-[invalid=true]:border-[#B42318]";

type Wrap = {
  label: string;
  error?: string;
  hint?: string;
  required?: boolean;
  className?: string;
};

function FieldShell({
  id,
  label,
  error,
  hint,
  required,
  className,
  children,
}: Wrap & { id: string; children: ReactNode }) {
  return (
    <div className={cn("grid gap-1.5", className)}>
      <label htmlFor={id} className="text-sm font-semibold text-ink">
        {label}
        {required ? (
          <span className="text-[#B42318]" aria-hidden="true">
            {" "}
            *
          </span>
        ) : (
          <span className="font-normal text-slate"> (optional)</span>
        )}
      </label>
      {children}
      {hint && !error && (
        <p id={`${id}-hint`} className="text-xs text-slate">
          {hint}
        </p>
      )}
      {error && (
        <p id={`${id}-error`} role="alert" className="text-xs font-medium text-[#B42318]">
          {error}
        </p>
      )}
    </div>
  );
}

const describedBy = (id: string, error?: string, hint?: string) =>
  [error ? `${id}-error` : null, hint ? `${id}-hint` : null].filter(Boolean).join(" ") || undefined;

export const TextField = forwardRef<HTMLInputElement, Wrap & ComponentProps<"input">>(
  function TextField({ label, error, hint, required, className, ...props }, ref) {
    const id = useId();
    return (
      <FieldShell
        id={id}
        label={label}
        error={error}
        hint={hint}
        required={required}
        className={className}
      >
        <input
          ref={ref}
          id={id}
          aria-invalid={!!error || undefined}
          aria-required={required || undefined}
          aria-describedby={describedBy(id, error, hint)}
          className={cn(control, "h-12")}
          {...props}
        />
      </FieldShell>
    );
  },
);

export const TextAreaField = forwardRef<HTMLTextAreaElement, Wrap & ComponentProps<"textarea">>(
  function TextAreaField({ label, error, hint, required, className, ...props }, ref) {
    const id = useId();
    return (
      <FieldShell
        id={id}
        label={label}
        error={error}
        hint={hint}
        required={required}
        className={className}
      >
        <textarea
          ref={ref}
          id={id}
          rows={5}
          aria-invalid={!!error || undefined}
          aria-required={required || undefined}
          aria-describedby={describedBy(id, error, hint)}
          className={cn(control, "resize-y py-3 leading-relaxed")}
          {...props}
        />
      </FieldShell>
    );
  },
);

export const SelectField = forwardRef<
  HTMLSelectElement,
  Wrap &
    ComponentProps<"select"> & {
      options: readonly (string | { value: string; label: string })[];
      placeholder?: string;
    }
>(function SelectField(
  { label, error, hint, required, className, options, placeholder = "Select…", ...props },
  ref,
) {
  const id = useId();
  return (
    <FieldShell
      id={id}
      label={label}
      error={error}
      hint={hint}
      required={required}
      className={className}
    >
      <select
        ref={ref}
        id={id}
        aria-invalid={!!error || undefined}
        aria-required={required || undefined}
        aria-describedby={describedBy(id, error, hint)}
        className={cn(
          control,
          "bg-[url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%2216%22 height=%2216%22 fill=%22none%22 stroke=%22%237A1F3D%22 stroke-width=%222%22><path d=%22m4 6 4 4 4-4%22/></svg>')] h-12 appearance-none bg-[length:16px] bg-[right_1rem_center] bg-no-repeat pr-10",
        )}
        {...props}
      >
        <option value="">{placeholder}</option>
        {options.map((o) => {
          const v = typeof o === "string" ? o : o.value;
          const l = typeof o === "string" ? o : o.label;
          return (
            <option key={v} value={v}>
              {l}
            </option>
          );
        })}
      </select>
    </FieldShell>
  );
});

/** Hidden honeypot: bots fill it, humans and assistive tech never see it. */
export function Honeypot(props: ComponentProps<"input">) {
  return (
    <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
      <label>
        Website
        <input type="text" tabIndex={-1} autoComplete="off" {...props} />
      </label>
    </div>
  );
}
