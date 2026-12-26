"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { DemoLabels, DemoPathContent } from "@/content/demo";
import { IconPause, IconPlay, IconSoundOff, IconSoundOn } from "./icons";

/** How much of a reel must be on screen before it starts by itself. */
const START_AT = 0.6;

/* The demo reels, grouped by path. Exactly one plays at a time: whichever is on
   screen, and when it ends, the next one of the same path that is also on
   screen (side by side on a desktop) or itself again (stacked on a phone).
   Files load only when their reel first plays. */
export function DemoPaths({
  paths,
  labels,
}: {
  paths: DemoPathContent[];
  labels: DemoLabels;
}) {
  const videos = useRef<(HTMLVideoElement | null)[]>([]);
  const bars = useRef<(HTMLElement | null)[]>([]);
  const ratios = useRef<number[]>([]);
  const current = useRef(-1);
  // Set by the visitor's pause (or reduced motion): nothing starts by itself.
  const held = useRef(false);
  const mutedRef = useRef(true);

  const [playing, setPlaying] = useState(-1);
  const [muted, setMuted] = useState(true);

  const applyMuted = useCallback((next: boolean) => {
    mutedRef.current = next;
    setMuted(next);
    videos.current.forEach((video) => {
      if (video) video.muted = next;
    });
  }, []);

  const play = useCallback(
    (index: number) => {
      videos.current.forEach((video, i) => {
        if (i !== index) video?.pause();
      });
      const video = videos.current[index];
      if (!video) return;
      current.current = index;
      video.muted = mutedRef.current;
      video.play().catch((error: unknown) => {
        // Browsers may refuse sound on a reel the visitor did not tap.
        if (error instanceof DOMException && error.name === "NotAllowedError" && !video.muted) {
          applyMuted(true);
          video.play().catch(() => {});
        }
      });
    },
    [applyMuted],
  );

  useEffect(() => {
    held.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const follow = () => {
      const seen = (i: number) => ratios.current[i] ?? 0;
      const now = current.current;
      if (now >= 0 && seen(now) >= START_AT) {
        // Back on screen after being scrolled away.
        if (!held.current && videos.current[now]?.paused) play(now);
        return;
      }
      let best = -1;
      videos.current.forEach((_, i) => {
        if (seen(i) >= START_AT && (best < 0 || seen(i) > seen(best))) best = i;
      });
      if (best >= 0 && !held.current) play(best);
      else if (now >= 0 && seen(now) < 0.25) videos.current[now]?.pause();
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const index = videos.current.indexOf(entry.target as HTMLVideoElement);
          if (index >= 0) ratios.current[index] = entry.intersectionRatio;
        });
        follow();
      },
      { threshold: [0, 0.25, START_AT, 0.8, 1] },
    );
    videos.current.forEach((video) => video && observer.observe(video));
    return () => observer.disconnect();
  }, [play]);

  const toggle = (index: number) => {
    const video = videos.current[index];
    if (!video) return;
    if (video.paused) {
      held.current = false;
      play(index);
    } else {
      held.current = true;
      video.pause();
    }
  };

  const onEnded = (index: number, siblings: number[]) => {
    const at = siblings.indexOf(index);
    const order = [...siblings.slice(at + 1), ...siblings.slice(0, at + 1)];
    play(order.find((i) => (ratios.current[i] ?? 0) >= START_AT) ?? index);
  };

  let offset = 0;

  return paths.map((path, pathIndex) => {
    const first = offset;
    offset += path.reels.length;
    const siblings = path.reels.map((_, i) => first + i);
    return (
      <section
        key={path.id}
        id={path.id}
        className={pathIndex % 2 ? "band demo-path" : "band band--deep demo-path"}
        data-playing={siblings.includes(playing) ? "true" : undefined}
      >
        <div
          className={
            // Two reels leave room for the heading beside them; three do not.
            path.reels.length < 3 ? "wrap reveal demo-path__beside" : "wrap reveal"
          }
        >
          <div>
            <p className="eyebrow">{path.eyebrow}</p>
            <h2>{path.h2}</h2>
            <p className="lede">{path.lede}</p>
          </div>

          <ul className="demo-reels">
            {path.reels.map((reel, i) => {
              const index = first + i;
              const isPlaying = playing === index;
              return (
                <li className="demo-reel" key={reel.file}>
                  <div className="demo-reel__frame" data-active={isPlaying ? "true" : undefined}>
                    <video
                      ref={(el) => {
                        videos.current[index] = el;
                      }}
                      src={`/demo/${reel.file}.mp4`}
                      poster={`/demo/${reel.file}.webp`}
                      width={720}
                      height={1280}
                      preload="none"
                      muted
                      playsInline
                      aria-label={reel.title}
                      onClick={() => toggle(index)}
                      onPlay={() => setPlaying(index)}
                      onPause={() => setPlaying((p) => (p === index ? -1 : p))}
                      onEnded={() => onEnded(index, siblings)}
                      onTimeUpdate={(e) => {
                        const { currentTime, duration } = e.currentTarget;
                        const bar = bars.current[index];
                        if (bar && duration) {
                          bar.style.transform = `scaleX(${currentTime / duration})`;
                        }
                      }}
                    />
                    <div className="demo-reel__controls">
                      <button
                        type="button"
                        onClick={() => toggle(index)}
                        aria-label={`${isPlaying ? labels.pause : labels.play}: ${reel.title}`}
                      >
                        {isPlaying ? <IconPause /> : <IconPlay />}
                      </button>
                      {isPlaying ? (
                        <button
                          type="button"
                          onClick={() => applyMuted(!muted)}
                          aria-label={muted ? labels.soundOn : labels.soundOff}
                        >
                          {muted ? <IconSoundOff /> : <IconSoundOn />}
                        </button>
                      ) : null}
                    </div>
                    <span className="demo-reel__bar" aria-hidden="true">
                      <i
                        ref={(el) => {
                          bars.current[index] = el;
                        }}
                      />
                    </span>
                  </div>
                  <h3>{reel.title}</h3>
                  <p>{reel.body}</p>
                </li>
              );
            })}
          </ul>
        </div>
      </section>
    );
  });
}
