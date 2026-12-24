"use client";

import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";
import { clsx } from "clsx";

const VIDEO_ID = "09KxiRLC7s4";
const START_SECONDS = 489;
const END_SECONDS = 520;
const PLAYING = 1;
const ENDED = 0;

interface Player {
  playVideo(): void;
  pauseVideo(): void;
  mute(): void;
  seekTo(seconds: number, allowSeekAhead: boolean): void;
  getCurrentTime(): number;
  destroy(): void;
}

interface YouTubeApi {
  Player: new (
    element: HTMLElement,
    options: {
      host: string;
      videoId: string;
      width: string;
      height: string;
      playerVars: Record<string, string | number>;
      events: {
        onReady: () => void;
        onStateChange: (event: { data: number }) => void;
      };
    },
  ) => Player;
}

declare global {
  interface Window {
    YT?: Partial<YouTubeApi>;
    onYouTubeIframeAPIReady?: () => void;
  }
}

let apiPromise: Promise<YouTubeApi> | undefined;

function loadYouTubeApi(): Promise<YouTubeApi> {
  apiPromise ??= new Promise((resolve, reject) => {
    if (window.YT?.Player) return resolve(window.YT as YouTubeApi);
    window.onYouTubeIframeAPIReady = () => resolve(window.YT as YouTubeApi);
    const script = document.createElement("script");
    script.src = "https://www.youtube.com/iframe_api";
    script.async = true;
    script.onerror = () => {
      apiPromise = undefined;
      script.remove();
      reject(new Error("YouTube API nicht erreichbar"));
    };
    document.head.appendChild(script);
  });
  return apiPromise;
}

/**
 * Stummes Hintergrundvideo (Ausschnitt 8:09 bis 8:40). Es erscheint erst, wenn es
 * wirklich läuft; bis dahin und bei jedem Fehler bleibt das Standbild darunter sichtbar.
 */
export default function HeroVideo({
  pauseLabel,
  playLabel,
}: {
  pauseLabel: string;
  playLabel: string;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const playerRef = useRef<Player | null>(null);
  const pausedByUser = useRef(false);
  const [started, setStarted] = useState(false);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    const connection = (
      navigator as Navigator & { connection?: { saveData?: boolean } }
    ).connection;
    if (
      !container ||
      connection?.saveData ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    let cancelled = false;
    let ready = false;
    let visible = true;
    let timer: ReturnType<typeof setInterval> | undefined;

    const sync = () => {
      if (!ready) return;
      if (visible && !pausedByUser.current) playerRef.current?.playVideo();
      else playerRef.current?.pauseVideo();
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });

    loadYouTubeApi()
      .then((YT) => {
        if (cancelled) return;
        const mount = document.createElement("div");
        container.appendChild(mount);
        const player = new YT.Player(mount, {
          host: "https://www.youtube-nocookie.com",
          videoId: VIDEO_ID,
          width: "100%",
          height: "100%",
          playerVars: {
            autoplay: 1,
            mute: 1,
            start: START_SECONDS,
            controls: 0,
            disablekb: 1,
            fs: 0,
            iv_load_policy: 3,
            playsinline: 1,
            rel: 0,
            origin: window.location.origin,
          },
          events: {
            onReady: () => {
              if (cancelled) return;
              ready = true;
              playerRef.current = player;
              container
                .querySelector("iframe")
                ?.setAttribute("tabindex", "-1");
              player.mute();
              sync();
              observer.observe(container);
              timer = setInterval(() => {
                const time = player.getCurrentTime();
                if (time >= END_SECONDS || time < START_SECONDS - 2) {
                  player.seekTo(START_SECONDS, true);
                }
              }, 500);
            },
            onStateChange: ({ data }) => {
              if (cancelled) return;
              if (data === PLAYING) setStarted(true);
              if (data === ENDED) player.seekTo(START_SECONDS, true);
            },
          },
        });
      })
      .catch(() => {
        // Standbild bleibt stehen.
      });

    return () => {
      cancelled = true;
      clearInterval(timer);
      observer.disconnect();
      playerRef.current?.destroy();
      playerRef.current = null;
      container.replaceChildren();
    };
  }, []);

  const toggle = () => {
    pausedByUser.current = !paused;
    if (paused) playerRef.current?.playVideo();
    else playerRef.current?.pauseVideo();
    setPaused(!paused);
  };

  return (
    <>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden [container-type:size]"
      >
        <div
          ref={containerRef}
          className={clsx(
            // 16:9, immer flächenfüllend; Faktor 1.2 schneidet die YouTube-Ränder ab.
            "absolute left-1/2 top-1/2 h-[max(100cqh,56.25cqw)] w-[max(100cqw,177.78cqh)] -translate-x-1/2 -translate-y-1/2 scale-[1.2] transition-opacity duration-1000 [&>iframe]:h-full [&>iframe]:w-full",
            started ? "opacity-100" : "opacity-0",
          )}
        />
      </div>
      {started && (
        <button
          type="button"
          onClick={toggle}
          aria-label={paused ? playLabel : pauseLabel}
          className="absolute bottom-5 right-4 z-20 cursor-pointer rounded-full border border-white/40 bg-black/60 p-3 text-white transition-colors hover:bg-black sm:right-6 lg:right-8"
        >
          {paused ? (
            <Play aria-hidden="true" className="h-4 w-4" />
          ) : (
            <Pause aria-hidden="true" className="h-4 w-4" />
          )}
        </button>
      )}
    </>
  );
}
