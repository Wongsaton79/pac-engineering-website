import { useState } from 'react';
import { COMPANY_INFO } from '../data/pacData';

interface PacLogoProps {
  variant?: 'light' | 'dark';
  className?: string;
}

/**
 * Displays the authentic official PAC Engineering logo from pacengineering.co.th
 * with a crisp geometric vector fallback if the external image cannot be loaded.
 */
export default function PacLogo({ variant = 'light', className = '' }: PacLogoProps) {
  const [logoError, setLogoError] = useState(false);

  if (!logoError) {
    return (
      <span className={`inline-flex items-center gap-2.5 shrink-0 ${className}`}>
        <span
          className={`inline-flex items-center rounded-md ${
            variant === 'dark' ? 'bg-white px-2.5 py-1' : ''
          }`}
        >
          <img
            src={COMPANY_INFO.logoUrl}
            alt="PAC Engineering Service Co., Ltd."
            referrerPolicy="no-referrer"
            onError={() => setLogoError(true)}
            className="h-9 w-auto max-w-[180px] object-contain"
          />
        </span>
      </span>
    );
  }

  return (
    <span
      className={`inline-flex items-center gap-2.5 text-lg font-extrabold tracking-tight whitespace-nowrap shrink-0 ${
        variant === 'dark' ? 'text-white' : 'text-slate-950'
      } ${className}`}
    >
      <span
        aria-hidden="true"
        className="flex h-8 w-8 items-center justify-center rounded-md bg-sky-600 text-sm font-extrabold text-white"
      >
        PAC
      </span>
      <span>PAC Engineering</span>
    </span>
  );
}
