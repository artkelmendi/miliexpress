"use client";

import { useState } from "react";
import { cx, coverUrl } from "@/lib/utils";

/**
 * Editorial cover image. Loads a deterministic photo and, if it ever fails,
 * falls back to a tasteful branded gradient so the layout never breaks.
 */
export function Cover({
  seed,
  alt,
  width,
  height,
  className,
  imgClassName,
  grayscale = false,
  priority = false,
  rounded = true,
}: {
  seed: string;
  alt: string;
  width: number;
  height: number;
  className?: string;
  imgClassName?: string;
  grayscale?: boolean;
  priority?: boolean;
  rounded?: boolean;
}) {
  const [failed, setFailed] = useState(false);

  return (
    <div
      className={cx(
        "relative overflow-hidden bg-paper-sunken",
        rounded && "rounded-lg",
        className,
      )}
      style={{ aspectRatio: `${width} / ${height}` }}
    >
      {failed ? (
        <div
          aria-hidden
          className="absolute inset-0 flex items-center justify-center"
          style={{
            background:
              "linear-gradient(135deg,#1c1b16 0%,#2c2a22 45%,#c8102e 140%)",
          }}
        >
          <span className="font-display text-2xl font-black tracking-tight text-paper/90">
            MILI<span className="text-brand-soft">EXPRESS</span>
          </span>
        </div>
      ) : (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={coverUrl(seed, width, height, { grayscale })}
          alt={alt}
          width={width}
          height={height}
          loading={priority ? "eager" : "lazy"}
          decoding="async"
          onError={() => setFailed(true)}
          className={cx(
            "h-full w-full object-cover transition-transform duration-700 ease-out",
            imgClassName,
          )}
        />
      )}
    </div>
  );
}
