type IconProps = {
  className?: string;
};

const base = "stroke-current fill-none";

export function IconHarmonizacao({ className }: IconProps) {
  return (
    <svg viewBox="0 0 48 48" className={className} strokeWidth="1.4">
      <path
        className={base}
        d="M24 6c9 0 15 7 15 15 0 9-6 17-15 17S9 30 9 21C9 13 15 6 24 6Z"
      />
      <path className={base} d="M17 20c1.5-2 3-2 4 0M27 20c1.5-2 3-2 4 0" />
      <path className={base} d="M18 29c3 3 9 3 12 0" />
      <path className={base} d="M24 24v3" />
    </svg>
  );
}

export function IconQuiropraxia({ className }: IconProps) {
  return (
    <svg viewBox="0 0 48 48" className={className} strokeWidth="1.4">
      <path className={base} d="M24 5v10" />
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <ellipse
          key={i}
          className={base}
          cx={24 + (i % 2 === 0 ? -1.5 : 1.5)}
          cy={16 + i * 4.5}
          rx="5"
          ry="2.6"
        />
      ))}
      <path className={base} d="M24 40v-3" />
    </svg>
  );
}

export function IconNutricao({ className }: IconProps) {
  return (
    <svg viewBox="0 0 48 48" className={className} strokeWidth="1.4">
      <path
        className={base}
        d="M24 15c-6-6-16-3-16 5 0 9 10 16 16 20 6-4 16-11 16-20 0-8-10-11-16-5Z"
      />
      <path className={base} d="M24 15c0-4 1.5-7 4-9" />
    </svg>
  );
}

export function IconHipnose({ className }: IconProps) {
  return (
    <svg viewBox="0 0 48 48" className={className} strokeWidth="1.4">
      <path
        className={base}
        d="M24 8c8 3 8 9 2 12 8 1 10 8 3 13-6 4-14 1-14-6"
      />
      <circle className={base} cx="24" cy="24" r="17" />
    </svg>
  );
}

export function IconMassoterapia({ className }: IconProps) {
  return (
    <svg viewBox="0 0 48 48" className={className} strokeWidth="1.4">
      <path
        className={base}
        d="M11 26c0 8 6 13 13 13s13-5 13-13"
      />
      <path className={base} d="M15 26v-9a3 3 0 0 1 6 0v6" />
      <path className={base} d="M21 23v-11a3 3 0 0 1 6 0v11" />
      <path className={base} d="M27 23v-8a3 3 0 0 1 6 0v11" />
    </svg>
  );
}

export function IconWhatsApp({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor">
      <path d="M12.04 2.003c-5.53 0-10.02 4.48-10.02 10.02 0 1.77.46 3.49 1.34 5.01L2 22l5.11-1.34a9.98 9.98 0 0 0 4.93 1.3h.004c5.53 0 10.02-4.48 10.02-10.02 0-2.68-1.04-5.19-2.94-7.08a9.96 9.96 0 0 0-7.08-2.9Zm5.9 14.35c-.25.7-1.45 1.35-2 1.44-.53.09-1.13.13-3.06-.64-2.58-1.03-4.26-3.62-4.4-3.79-.13-.17-1.05-1.4-1.05-2.67 0-1.27.66-1.9.9-2.16.24-.26.52-.32.7-.32h.5c.16 0 .38-.03.58.45.25.6.83 2.07.9 2.22.07.15.11.32.02.51-.09.19-.13.31-.26.48-.13.16-.28.36-.4.48-.13.13-.27.28-.12.55.16.27.7 1.16 1.51 1.88 1.03.92 1.9 1.21 2.17 1.34.27.13.43.11.59-.07.16-.18.68-.79.86-1.06.18-.27.36-.22.6-.13.24.09 1.53.72 1.79.85.26.13.44.19.5.3.06.11.06.63-.19 1.24Z" />
    </svg>
  );
}
