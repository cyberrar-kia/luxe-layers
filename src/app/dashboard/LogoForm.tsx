"use client";

import { useActionState } from "react";
import { SaveButton } from "@/components/SaveButton";
import { saveLogoAction } from "./actions";

export function LogoForm({ logoUrl }: { logoUrl: string | null }) {
  const [error, formAction] = useActionState(saveLogoAction, null);
  return (
    <form action={formAction} className="flex items-center gap-4">
      {logoUrl ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={logoUrl} alt="Current logo" className="h-14 w-14 rounded-xl border border-stone-200 object-contain bg-white p-1" />
      ) : (
        <div className="flex h-14 w-14 items-center justify-center rounded-xl border border-dashed border-stone-300 text-[10px] text-stone-400">
          No logo
        </div>
      )}
      <div className="flex-1 space-y-2">
        {error && <p className="text-sm font-semibold text-red-700">{error}</p>}
        <input name="logo" type="file" accept="image/jpeg,image/png,image/webp,image/gif" className="input" />
      </div>
      <SaveButton className="shrink-0" />
    </form>
  );
}
