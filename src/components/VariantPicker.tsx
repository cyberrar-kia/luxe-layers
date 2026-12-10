"use client";

import { useState } from "react";

/** Pickable size/colour buttons — cosmetic selection shown above Add to
 * cart, matching the simple comma-list labels set in the admin. */
export function VariantPicker({ sizes, colors }: { sizes: string[]; colors: string[] }) {
  const [size, setSize] = useState(sizes[0] ?? null);
  const [color, setColor] = useState(colors[0] ?? null);

  if (sizes.length === 0 && colors.length === 0) return null;

  return (
    <div className="space-y-4">
      {sizes.length > 0 && (
        <div>
          <p className="label">Size{size ? `: ${size}` : ""}</p>
          <div className="flex flex-wrap gap-2">
            {sizes.map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => setSize(s)}
                className={`h-9 min-w-9 rounded-lg border px-2 text-sm font-semibold transition ${
                  s === size
                    ? "border-[var(--brand)] bg-[var(--brand)] text-white"
                    : "border-stone-300 bg-white text-stone-700 hover:border-stone-400"
                }`}
              >
                {s}
              </button>
            ))}
          </div>
        </div>
      )}
      {colors.length > 0 && (
        <div>
          <p className="label">Colour{color ? `: ${color}` : ""}</p>
          <div className="flex flex-wrap gap-2">
            {colors.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setColor(c)}
                className={`rounded-full border px-3.5 py-1.5 text-sm font-semibold transition ${
                  c === color
                    ? "border-[var(--brand)] bg-[var(--brand)] text-white"
                    : "border-stone-300 bg-white text-stone-700 hover:border-stone-400"
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
