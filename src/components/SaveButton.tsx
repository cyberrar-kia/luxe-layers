"use client";

import { useFormStatus } from "react-dom";

/** Drop this inside any <form action={...}> instead of a plain submit
 * button — it reads that form's own pending state via useFormStatus, so
 * clicking Save visibly spins and disables instead of looking static. */
export function SaveButton({ label = "Save", className = "" }: { label?: string; className?: string }) {
  const { pending } = useFormStatus();
  return (
    <button type="submit" disabled={pending} className={`btn text-sm ${className}`}>
      {pending && (
        <svg className="h-4 w-4 animate-spin" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
          <path className="opacity-75" fill="currentColor" d="M12 2a10 10 0 0 1 10 10h-4a6 6 0 0 0-6-6V2z" />
        </svg>
      )}
      {pending ? "Saving…" : label}
    </button>
  );
}
