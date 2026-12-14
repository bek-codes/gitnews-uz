"use client";

import { useEffect, useRef, useState } from "react";
import { CodeIcon, GithubIcon } from "./icons";

interface RemoteImageProps {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  loading?: "lazy" | "eager";
}

/** GitHub OpenGraph rasmini shimmer va fallback bilan ko'rsatadi. */
export function RemoteImage({
  src,
  alt,
  className = "",
  imgClassName = "",
  loading = "lazy",
}: RemoteImageProps) {
  const [status, setStatus] = useState<"loading" | "loaded" | "error">(
    "loading",
  );
  const imageRef = useRef<HTMLImageElement | null>(null);

  useEffect(() => {
    const image = imageRef.current;
    if (image?.complete && image.naturalWidth > 0) {
      setStatus("loaded");
    }
  }, []);

  return (
    <div
      className={`relative overflow-hidden bg-surface-2 ${className}`}
      aria-busy={status === "loading"}
    >
      {status === "loading" && (
        <span className="skeleton absolute inset-0" aria-hidden="true" />
      )}

      {status === "error" ? (
        <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-emerald-500/20 via-surface-2 to-sky-500/10">
          <CodeIcon className="size-7 text-emerald-500/60" />
        </div>
      ) : (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          ref={imageRef}
          src={src}
          alt={alt}
          loading={loading}
          decoding="async"
          referrerPolicy="no-referrer"
          onLoad={() => setStatus("loaded")}
          onError={() => setStatus("error")}
          className={`h-full w-full object-cover transition-all duration-700 ${
            status === "loaded"
              ? "scale-100 opacity-100 blur-0"
              : "scale-105 opacity-0 blur-sm"
          } ${imgClassName}`}
        />
      )}
    </div>
  );
}

interface RepoAvatarProps {
  src: string;
  alt: string;
  className?: string;
}

/** Muallif avatari; yuklanmasa GitHub belgisiga qaytadi. */
export function RepoAvatar({ src, alt, className = "" }: RepoAvatarProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <span
        aria-label={alt}
        className={`inline-flex shrink-0 items-center justify-center rounded-full border border-line bg-surface-3 text-muted ${className}`}
      >
        <GithubIcon className="size-[58%]" />
      </span>
    );
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt={alt}
      loading="lazy"
      decoding="async"
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={`shrink-0 rounded-full border border-line bg-surface-3 object-cover ${className}`}
    />
  );
}
