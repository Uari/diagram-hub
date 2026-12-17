import React from 'react';

interface IconProps {
  size?: number;
  className?: string;
}

/** Minimal geometric Diagram Hub brand mark (connected nodes, zero AI sparkle) */
export const BrandMark: React.FC<IconProps> = ({ size = 26, className }) => (
  <svg
    className={className}
    width={size}
    height={size}
    viewBox="0 0 28 28"
    fill="none"
    aria-hidden="true"
  >
    <rect x="1.5" y="1.5" width="25" height="25" rx="7" fill="currentColor" />
    <rect x="6.5" y="7" width="6" height="6" rx="1.6" stroke="var(--brand-mark-fg)" strokeWidth="1.7" />
    <rect x="15.5" y="15" width="6" height="6" rx="1.6" fill="var(--brand-mark-fg)" />
    <path
      d="M12.5 10H16.5C17.6 10 18.5 10.9 18.5 12V15"
      stroke="var(--brand-mark-fg)"
      strokeWidth="1.7"
      strokeLinecap="round"
    />
    <circle cx="9.5" cy="18" r="2" stroke="var(--brand-mark-fg)" strokeWidth="1.6" />
    <path d="M9.5 13V16" stroke="var(--brand-mark-fg)" strokeWidth="1.6" strokeLinecap="round" />
  </svg>
);

export const CategoryIcon: React.FC<{ id: string; size?: number }> = ({ id, size = 15 }) => {
  const common = {
    width: size,
    height: size,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.85,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    'aria-hidden': true
  };

  switch (id) {
    case 'quant':
      return (
        <svg {...common}>
          <path d="M3 17l6-6 4 4 8-8" />
          <path d="M17 7h4v4" />
        </svg>
      );
    case 'network':
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="9" />
          <path d="M3.6 9h16.8M3.6 15h16.8" />
          <path d="M12 3a13 13 0 0 1 0 18M12 3a13 13 0 0 0 0 18" />
        </svg>
      );
    case 'ai':
      return (
        <svg {...common}>
          <rect x="7" y="7" width="10" height="10" rx="2" />
          <path d="M9 3v4M15 3v4M9 17v4M15 17v4M3 9h4M3 15h4M17 9h4M17 15h4" />
        </svg>
      );
    case 'cloud':
      return (
        <svg {...common}>
          <path d="M6.5 19h11a4 4 0 0 0 .5-7.97A5.5 5.5 0 0 0 7.2 9.4 3.5 3.5 0 0 0 6.5 19Z" />
        </svg>
      );
    case 'language':
      return (
        <svg {...common}>
          <path d="M21 15a2 2 0 0 1-2 2H8l-5 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
          <path d="M8 9h8M8 13h5" />
        </svg>
      );
    case 'data':
      return (
        <svg {...common}>
          <path d="M4 20h16" />
          <rect x="6" y="11" width="3" height="6" rx="0.8" />
          <rect x="11" y="7" width="3" height="10" rx="0.8" />
          <rect x="16" y="4" width="3" height="13" rx="0.8" />
        </svg>
      );
    case 'cert':
      return (
        <svg {...common}>
          <path d="M12 3l7 3v5c0 4.6-2.9 8.2-7 10-4.1-1.8-7-5.4-7-10V6l7-3z" />
          <path d="M9.5 12.2l1.8 1.8 3.6-4" />
        </svg>
      );
    default:
      return (
        <svg {...common}>
          <rect x="3" y="3" width="7" height="7" rx="1.5" />
          <rect x="14" y="3" width="7" height="7" rx="1.5" />
          <rect x="3" y="14" width="7" height="7" rx="1.5" />
          <rect x="14" y="14" width="7" height="7" rx="1.5" />
        </svg>
      );
  }
};

export const BookmarkIcon: React.FC<{ filled?: boolean; size?: number }> = ({ filled, size = 14 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill={filled ? 'currentColor' : 'none'}
    stroke="currentColor"
    strokeWidth="1.9"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M6 3h12a1 1 0 0 1 1 1v17l-7-4-7 4V4a1 1 0 0 1 1-1z" />
  </svg>
);

export const NoteIcon: React.FC<IconProps> = ({ size = 14 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.9"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
    <path d="M14 2v6h6M8 13h8M8 17h5" />
  </svg>
);

export const VolumeIcon: React.FC<IconProps> = ({ size = 14 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.9"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
    <path d="M15.5 8.5a5 5 0 0 1 0 7" />
    <path d="M19 5a9 9 0 0 1 0 14" />
  </svg>
);

export const CheckCircleIcon: React.FC<{ checked?: boolean; size?: number }> = ({ checked, size = 14 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <circle cx="12" cy="12" r="9" />
    {checked && <path d="M8.5 12.5l2.5 2.5 5-5.5" />}
  </svg>
);
