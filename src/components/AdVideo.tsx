"use client";

import { useState, type ReactNode } from "react";
import Image from "next/image";
import { Play } from "lucide-react";
import posthog from "posthog-js";

type Source =
  | { kind: "embed"; src: string }
  | { kind: "file"; src: string }
  | null;

/** Turns a share link into an embeddable source. Unknown links → null. */
export function parseVideoUrl(url: string): Source {
  if (!url) return null;
  const yt = url.match(
    /(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([\w-]{11})/,
  );
  if (yt)
    return {
      kind: "embed",
      src: `https://www.youtube-nocookie.com/embed/${yt[1]}?autoplay=1&rel=0&modestbranding=1&playsinline=1`,
    };
  const vimeo = url.match(/vimeo\.com\/(?:video\/)?(\d+)/);
  if (vimeo)
    return {
      kind: "embed",
      src: `https://player.vimeo.com/video/${vimeo[1]}?autoplay=1&dnt=1&title=0&byline=0&portrait=0`,
    };
  const loom = url.match(/loom\.com\/(?:share|embed)\/([\w]+)/);
  if (loom)
    return {
      kind: "embed",
      src: `https://www.loom.com/embed/${loom[1]}?autoplay=1&hide_owner=true&hide_share=true&hide_title=true`,
    };
  if (/\.(mp4|webm|mov)(\?|$)/i.test(url)) return { kind: "file", src: url };
  return null;
}

/**
 * The landing-page video. Shows a poster with a play button and only loads
 * the player on click, so a third-party embed never slows the first paint.
 * With no usable URL it renders `fallback` instead, so the page is
 * shippable before the video exists.
 */
export function AdVideo({
  url,
  poster,
  title,
  duration,
  captions,
  priority = false,
  fallback,
}: {
  url: string;
  poster: string;
  title: string;
  duration?: string;
  /** Path to a .vtt file. Viewers turn captions on from the player. */
  captions?: string;
  priority?: boolean;
  fallback: ReactNode;
}) {
  const source = parseVideoUrl(url);
  const [playing, setPlaying] = useState(false);

  if (!source) return <>{fallback}</>;

  return (
    <div className="relative aspect-video w-full overflow-hidden rounded-[6px] bg-ink shadow-2xl ring-1 ring-paper/10">
      {playing ? (
        source.kind === "embed" ? (
          <iframe
            src={source.src}
            title={title}
            allow="autoplay; fullscreen; picture-in-picture; encrypted-media"
            allowFullScreen
            className="absolute inset-0 h-full w-full"
          />
        ) : (
          <video
            src={source.src}
            poster={poster}
            controls
            autoPlay
            playsInline
            className="absolute inset-0 h-full w-full object-cover"
          >
            {captions ? (
              <track
                kind="captions"
                src={captions}
                srcLang="en"
                label="English"
              />
            ) : null}
          </video>
        )
      ) : (
        <button
          type="button"
          onClick={() => {
            setPlaying(true);
            if (posthog.__loaded) posthog.capture("ad_video_play");
          }}
          className="group absolute inset-0 h-full w-full"
        >
          <Image
            src={poster}
            alt=""
            fill
            priority={priority}
            sizes="(min-width: 1280px) 1240px, 100vw"
            className="object-cover"
          />
          <span className="absolute inset-0 bg-ink/20 transition-colors group-hover:bg-ink/10" />
          <span className="absolute inset-0 flex items-center justify-center">
            <span className="flex h-16 w-16 items-center justify-center rounded-full bg-brass text-ink shadow-lg transition-transform group-hover:scale-105 sm:h-24 sm:w-24">
              <Play className="ml-1 h-7 w-7 sm:h-9 sm:w-9" fill="currentColor" aria-hidden="true" />
            </span>
          </span>
          {/* Sits in the strip under the houses in the poster. */}
          <span className="absolute inset-x-0 bottom-0 flex h-[19%] items-center justify-between px-4 text-base font-semibold text-paper sm:px-8 sm:text-xl">
            <span>
              <span className="sr-only">Play video: </span>
              {title}
            </span>
            {duration ? <span className="text-paper/70">{duration}</span> : null}
          </span>
        </button>
      )}
    </div>
  );
}
