"use client";

import type { FieldValues, Path, UseFormSetError } from "react-hook-form";

type ApiResult = {
  ok: boolean;
  error?: string;
  ref?: string;
  issues?: { path: string; message: string }[];
};

/** POST JSON or FormData; maps server-side field issues back onto react-hook-form. */
export async function submitForm<T extends FieldValues>(
  url: string,
  body: object | FormData,
  setError: UseFormSetError<T>,
): Promise<ApiResult> {
  try {
    const res = await fetch(url, {
      method: "POST",
      ...(body instanceof FormData
        ? { body }
        : { body: JSON.stringify(body), headers: { "Content-Type": "application/json" } }),
    });
    const data = (await res.json().catch(() => ({ ok: false }))) as ApiResult;
    data.issues?.forEach((i) => setError(i.path as Path<T>, { message: i.message }));
    if (!res.ok || !data.ok)
      return { ok: false, error: data.error ?? "Something went wrong. Please try again." };
    return data;
  } catch {
    return { ok: false, error: "Network error. Please check your connection and try again." };
  }
}
