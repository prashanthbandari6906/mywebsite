import { useState } from 'react';
import { SITE } from '../data/site';

interface MediaPanelProps {
  src: string;
  alt: string;
  fallbackLabel: string;
  className?: string;
  labelClassName?: string;
  objectPosition?: string;
}

export function MediaPanel({
  src,
  alt,
  fallbackLabel,
  className = '',
  labelClassName = '',
  objectPosition = 'object-center',
}: MediaPanelProps) {
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);

  return (
    <div
      className={`relative overflow-hidden ${className}`}
      style={{
        background:
          'radial-gradient(120% 100% at 85% 95%, #C98A2E 0%, #5F4036 32%, #2B2140 68%, #14121A 100%)',
      }}
    >
      {/* Fine SVG film grain */}
      <div
        aria-hidden="true"
        className="film-grain pointer-events-none absolute inset-0 opacity-[0.08] mix-blend-overlay"
      />

      {/* Soft vignette for depth */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#14121A]/45 via-transparent to-[#14121A]/20"
      />

      {/* Huge outline serif initials or card number */}
      <div
        aria-hidden="true"
        className={`absolute inset-0 flex items-center justify-center transition-opacity duration-300 ${
          loaded && !failed ? 'opacity-0' : 'opacity-100'
        }`}
      >
        <span className={`outline-serif tracking-tight ${labelClassName}`}>
          {fallbackLabel}
        </span>
      </div>

      {/* Real image from public/ fades in smoothly once loaded */}
      {!failed && (
        <img
          src={src}
          alt={alt}
          referrerPolicy="no-referrer"
          loading="lazy"
          onLoad={() => setLoaded(true)}
          onError={() => setFailed(true)}
          className={`relative z-10 h-full w-full object-cover ${objectPosition} transition-opacity duration-500 ${
            loaded ? 'opacity-100' : 'opacity-0'
          }`}
        />
      )}
    </div>
  );
}

interface LogoMarkProps {
  onInk: boolean;
  size?: 'sm' | 'md';
}

export function LogoMark({ onInk, size = 'sm' }: LogoMarkProps) {
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);

  const imgHeight = size === 'md' ? 'h-8' : 'h-7';
  const showPanel = onInk;

  return (
    <span
      className={`inline-flex shrink-0 items-center whitespace-nowrap transition-colors duration-300 ${
        showPanel ? 'rounded-[12px] bg-[#F6F1E7] px-3 py-1.5' : 'py-1'
      }`}
    >
      {!failed && (
        <img
          src="/logo.png"
          alt={SITE.businessName}
          referrerPolicy="no-referrer"
          onLoad={() => setLoaded(true)}
          onError={() => setFailed(true)}
          className={`${imgHeight} w-auto object-contain ${
            loaded ? 'block' : 'hidden'
          }`}
        />
      )}
      {(!loaded || failed) && (
        <span className="font-serif text-[22px] leading-none tracking-tight text-[#14121A]">
          {SITE.businessName}
        </span>
      )}
    </span>
  );
}
