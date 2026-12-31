type LogoProps = {
  className?: string;
  /** Hide the mark from assistive tech when a parent link already has a label. */
  decorative?: boolean;
};

/**
 * Nextwebio wordmark: cream wordmark, orange "io" and the twin-slash mark
 * that echoes the studio's Spline hero.
 */
export default function Logo({ className = '', decorative = false }: LogoProps) {
  return (
    <span
      className={`brand ${className}`.trim()}
      dir="ltr"
      aria-label={decorative ? undefined : 'Nextwebio'}
      aria-hidden={decorative || undefined}
    >
      <b>
        NextWeb<em>io</em>
      </b>
      <svg viewBox="0 0 25 31" aria-hidden="true" focusable="false">
        <path d="M0 31 14 0H22L8 31ZM18 31V16L24 4 25 31Z" />
      </svg>
    </span>
  );
}
