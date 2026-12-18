'use client';

import { useLang } from '@/lib/i18n';

/**
 * Next mark, drawn in code like João's JS monogram: a night square with the
 * initial in Next teal, set in Fraunces. A proposal for Cesar's brand, not a copy
 * of the original logo file.
 */
export function Monogram({ size = 32 }: { size?: number }) {
  return (
    <span
      aria-hidden
      className="display inline-flex shrink-0 items-center justify-center bg-stone-950 text-brand-soft ring-1 ring-stone-800"
      style={{ width: size, height: size, borderRadius: size * 0.27, fontSize: size * 0.5, lineHeight: 1 }}
    >
      n
    </span>
  );
}

export function Brand({ size = 32, subtitle = true }: { size?: number; subtitle?: boolean }) {
  const { t } = useLang();
  return (
    <span className="inline-flex items-center gap-2.5">
      <Monogram size={size} />
      <span className="flex flex-col leading-none">
        <span className="display text-stone-900" style={{ fontSize: size * 0.62 }}>
          next
        </span>
        {subtitle && (
          <span className="mt-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-stone-500">
            {t({ pt: 'Consultoria empresarial', en: 'Business consulting' })}
          </span>
        )}
      </span>
    </span>
  );
}
