interface BrandLogoProps {
  inverted?: boolean;
  subtitle?: string;
}

export function BrandLogo({ inverted = false, subtitle = 'Pathology & Reference Lab' }: BrandLogoProps) {
  return (
    <span className="flex items-center gap-2.5 shrink-0">
      <svg
        className={`w-8 h-8 shrink-0 ${inverted ? 'text-light-inverse-primary' : 'text-light-primary'}`}
        viewBox="0 0 32 32"
        fill="none"
        aria-hidden="true"
      >
        <rect x="2" y="2" width="28" height="28" rx="6" fill="currentColor" />
        <path
          d="M16 8V24M8 16H24"
          stroke={inverted ? '#003352' : '#FFFFFF'}
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        {!inverted && <circle cx="22" cy="10" r="2.2" fill="#86F2E4" />}
      </svg>
      <span className="flex flex-col text-left">
        <span
          className={`font-headline text-[18px] font-semibold leading-tight whitespace-nowrap ${
            inverted ? 'text-light-inverse-on-surface' : 'text-light-on-surface'
          }`}
        >
          {inverted ? 'Aurelia LIMS' : 'Aurelia Diagnostics'}
        </span>
        <span
          className={`font-label text-[11px] font-semibold leading-tight whitespace-nowrap ${
            inverted ? 'text-light-outline-variant' : 'text-light-secondary'
          }`}
        >
          {subtitle}
        </span>
      </span>
    </span>
  );
}
