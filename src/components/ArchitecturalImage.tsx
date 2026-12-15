import { useEffect, useState } from 'react';

interface ArchitecturalImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
  /** Parallax leve al hacer scroll (solo heroes). */
  parallax?: boolean;
}

export function ArchitecturalImage({
  src,
  alt,
  className = 'w-full h-full object-cover',
  fallbackLabel,
  parallax = false,
}: ArchitecturalImageProps) {
  const [hasError, setHasError] = useState(false);

  // El fallback no debe quedar pegado cuando cambia la imagen (otra obra, otra foto).
  useEffect(() => {
    setHasError(false);
  }, [src]);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className="w-full h-full min-h-[180px] flex flex-col items-center justify-center p-lg bg-light-surface-container dark:bg-dark-surface-container border border-light-outline dark:border-dark-outline text-center"
      >
        <span className="blueprint-cross w-6 h-6 inline-block text-amber mb-md" aria-hidden="true" />
        <span className="font-label text-label-sm uppercase text-light-on-surface-muted dark:text-dark-on-surface-muted max-w-xs">
          {fallbackLabel || alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      data-m-img
      data-m-parallax={parallax ? '' : undefined}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
