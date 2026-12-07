import { useState } from "react";
import type { ReactNode } from "react";

interface Props {
  src: string;
  alt: string;
  fallback: ReactNode;
  className?: string;
}

export default function SmartImage({ src, alt, fallback, className }: Props) {
  const [failed, setFailed] = useState(false);
  if (failed) return <>{fallback}</>;
  return (
    <img
      className={className}
      src={src}
      alt={alt}
      loading="lazy"
      onError={() => setFailed(true)}
    />
  );
}