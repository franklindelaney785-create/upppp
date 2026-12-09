import React from 'react';

interface IconProps {
  className?: string;
}

/**
 * Custom architectural logo mark matching the client's attached Cessi Triplett emblem:
 * Sage-olive house silhouette with arched doorway flanked by olive/botanical sprigs.
 */
export function CessiLogoMark({ className = 'w-9 h-9' }: IconProps) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Left botanical sprig */}
      <path
        d="M17 48C12 40 10 31 12 22"
        stroke="#DFC082"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <path
        d="M12 36C8.5 34.5 6.5 31.5 7 28.5C10 29 12.2 31.8 12 36Z"
        fill="#89A991"
      />
      <path
        d="M11.5 27.5C8 25.5 6.8 22 8 19C11 20 12.5 23.5 11.5 27.5Z"
        fill="#DFC082"
      />
      <path
        d="M14.5 42C10 41.5 7.5 39 7.5 36C10.5 36 13.5 38.2 14.5 42Z"
        fill="#A6C1AD"
      />
      {/* Right botanical sprig */}
      <path
        d="M47 48C52 39 53.5 30 51 21"
        stroke="#DFC082"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <path
        d="M51.5 35C55 33.5 56.8 30.5 56.2 27.5C53.2 28 51.2 30.8 51.5 35Z"
        fill="#89A991"
      />
      <path
        d="M51.5 26C54.5 24 55.8 20.5 54.5 17.5C51.5 18.5 50.2 22 51.5 26Z"
        fill="#DFC082"
      />
      <path
        d="M49 41.5C53.5 41 56 38.5 56 35.5C53 35.5 50 37.8 49 41.5Z"
        fill="#A6C1AD"
      />
      {/* Heritage emerald house silhouette */}
      <path
        d="M32 14L17 27.5V48.5H47V27.5L32 14Z"
        fill="#2E4E3B"
      />
      {/* Chimney */}
      <rect x="39" y="16.5" width="4" height="7" fill="#2E4E3B" />
      {/* Roofline trim */}
      <path
        d="M14.5 29L32 13L49.5 29"
        stroke="#DFC082"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Arched doorway & window */}
      <path
        d="M28.5 48.5V39.5C28.5 37.567 30.067 36 32 36C33.933 36 35.5 37.567 35.5 39.5V48.5H28.5Z"
        fill="#FAF6EE"
      />
      <circle cx="32" cy="27.5" r="2.2" fill="#DFC082" />
    </svg>
  );
}

/* Classic WordPress / Dashicons & FontAwesome-heritage solid/clean icons */

export function WpHouseIcon({ className = 'w-6 h-6' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12 3.172L2.293 12.879a1 1 0 001.414 1.414L5 13v7a1 1 0 001 1h4v-5a1 1 0 011-1h2a1 1 0 011 1v5h4a1 1 0 001-1v-7l1.293 1.293a1 1 0 001.414-1.414L12 3.172z" />
    </svg>
  );
}

export function WpCartIcon({ className = 'w-6 h-6' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M7 18c-1.1 0-1.99.9-1.99 2S5.9 22 7 22s2-.9 2-2-.9-2-2-2zm10 0c-1.1 0-1.99.9-1.99 2S15.9 22 17 22s2-.9 2-2-.9-2-2-2zM7.16 14.26l.03-.12.9-1.64h7.45c.75 0 1.41-.41 1.75-1.03l3.58-6.49A1 1 0 0020 3.5H5.21l-.94-2H1v2h2l3.6 7.59-1.35 2.44C4.52 14.37 5.48 16 7 16h12v-2H7.42c-.14 0-.25-.11-.26-.25z" />
    </svg>
  );
}

export function WpConciergeBellIcon({ className = 'w-6 h-6' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M11 4V3h2v1a1 1 0 010 2h-.25v1.05A8.004 8.004 0 0120 15v2H4v-2a8.004 8.004 0 017.25-7.95V6H11a1 1 0 010-2zM2 18h20v2H2v-2z" />
    </svg>
  );
}

export function WpHandshakeIcon({ className = 'w-6 h-6' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M21.4 7.6l-3.9-3.9a1.5 1.5 0 00-2.1 0l-2.3 2.3-1.4-1.4a1.5 1.5 0 00-2.1 0L2.6 11.6a1.5 1.5 0 000 2.1l3.6 3.6a1.5 1.5 0 002.1 0l.7-.7.9.9a1.5 1.5 0 002.1 0l.7-.7.8.8a1.5 1.5 0 002.1 0l5.8-5.8a1.5 1.5 0 000-2.2zM7.2 15.8l-3.1-3.1 6.1-6.1 1.4 1.4-3.7 3.7a1 1 0 001.4 1.4l3.7-3.7 1.1 1.1-4.8 4.8a1 1 0 01-1.4 0l-.7.5zm10.4-3.3l-4.6 4.6-.8-.8 3.2-3.2a.75.75 0 00-1.06-1.06l-3.2 3.2-.8-.8 4.8-4.8 1.5-1.5 3.1 3.1-2.04 1.26z" />
    </svg>
  );
}

export function WpKeyIcon({ className = 'w-6 h-6' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12.65 10A5.998 5.998 0 007 6c-3.31 0-6 2.69-6 6s2.69 6 6 6a5.998 5.998 0 005.65-4H17v4h4v-4h2v-4H12.65zM7 14c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2z" />
    </svg>
  );
}

export function WpClockIcon({ className = 'w-6 h-6' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12 2C6.486 2 2 6.486 2 12s4.486 10 10 10 10-4.486 10-10S17.514 2 12 2zm0 18c-4.411 0-8-3.589-8-8s3.589-8 8-8 8 3.589 8 8-3.589 8-8 8zm1-13h-2v6l5.25 3.15.75-1.23-4-2.42V7z" />
    </svg>
  );
}

export function WpSuitcaseIcon({ className = 'w-6 h-6' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M20 6h-4V4c0-1.11-.89-2-2-2h-4c-1.11 0-2 .89-2 2v2H4c-1.11 0-1.99.89-1.99 2L2 19c0 1.11.89 2 2 2h16c1.11 0 2-.89 2-2V8c0-1.11-.89-2-2-2zm-6 0h-4V4h4v2z" />
    </svg>
  );
}

export function WpWreathHeartIcon({ className = 'w-6 h-6' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
    </svg>
  );
}

export function FacebookIcon({ className = 'w-4 h-4' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z" />
    </svg>
  );
}

export function InstagramIcon({ className = 'w-4 h-4' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 01-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 017.8 2m-.2 2A3.6 3.6 0 004 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 003.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6m9.65 1.5a1.25 1.25 0 011.25 1.25A1.25 1.25 0 0117.25 8 1.25 1.25 0 0116 6.75a1.25 1.25 0 011.25-1.25M12 7a5 5 0 015 5 5 5 0 01-5 5 5 5 0 01-5-5 5 5 0 015-5m0 2a3 3 0 00-3 3 3 3 0 003 3 3 3 0 003-3 3 3 0 00-3-3z" />
    </svg>
  );
}

export function PinterestIcon({ className = 'w-4 h-4' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12.017 2C6.486 2 2 6.486 2 12.017c0 4.238 2.636 7.854 6.356 9.312-.088-.791-.167-2.005.035-2.868.181-.78 1.172-4.97 1.172-4.97s-.299-.6-.299-1.486c0-1.39.806-2.428 1.81-2.428.852 0 1.264.64 1.264 1.408 0 .858-.546 2.14-.828 3.33-.236.995.5 1.807 1.48 1.807 1.778 0 3.144-1.874 3.144-4.58 0-2.393-1.72-4.068-4.176-4.068-2.845 0-4.516 2.135-4.516 4.34 0 .859.331 1.781.745 2.281a.3.3 0 01.069.288l-.278 1.133c-.044.183-.145.223-.335.134-1.249-.581-2.03-2.407-2.03-3.874 0-3.154 2.292-6.052 6.608-6.052 3.469 0 6.165 2.473 6.165 5.776 0 3.447-2.173 6.22-5.19 6.22-1.013 0-1.965-.525-2.291-1.148l-.623 2.378c-.226.869-.835 1.958-1.244 2.621.937.29 1.931.446 2.962.446 5.531 0 10.017-4.486 10.017-10.017C22.034 6.486 17.548 2 12.017 2z" />
    </svg>
  );
}
