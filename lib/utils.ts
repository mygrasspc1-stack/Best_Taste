import type { CSSProperties } from 'react';
import type { ProjectPalette } from './projects';

const FA_DIGITS = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹'];

/** Convert Latin digits in a string/number to Persian digits. */
export function faDigits(value: string | number): string {
  return String(value).replace(/\d/g, (d) => FA_DIGITS[Number(d)]);
}

export function faNumber(value: number): string {
  return faDigits(value.toLocaleString('en-US'));
}

export function pad2(n: number): string {
  return faDigits(String(n).padStart(2, '0'));
}

export function cx(...parts: Array<string | false | null | undefined>): string {
  return parts.filter(Boolean).join(' ');
}

/** Expose a project palette as CSS custom properties for scoped theming. */
export function paletteVars(p: ProjectPalette): CSSProperties {
  return {
    '--p-bg': p.bg,
    '--p-surface': p.surface,
    '--p-fg': p.fg,
    '--p-muted': p.muted,
    '--p-accent': p.accent,
    '--p-accent2': p.accent2,
    '--p-deep': p.deep,
    '--p-mode': p.mode,
  } as CSSProperties;
}
