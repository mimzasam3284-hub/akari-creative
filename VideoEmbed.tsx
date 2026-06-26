"use client";

import { useState } from "react";

export default function VideoEmbed({
  embedUrl,
  title,
}: {
  embedUrl: string;
  title: string;
}) {
  const [playing, setPlaying] = useState(false);

  if (playing) {
    return (
      <div className="relative aspect-video w-full overflow-hidden bg-ink">
        <iframe
          src={embedUrl}
          title={title}
          className="absolute inset-0 h-full w-full"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          loading="lazy"
        />
      </div>
    );
  }

  return (
    <button
      type="button"
      onClick={() => setPlaying(true)}
      aria-label={`${title} を再生`}
      className="group relative flex aspect-video w-full items-center justify-center overflow-hidden bg-gradient-to-br from-ember-deep via-ink to-ink"
    >
      <span className="absolute inset-0 bg-grain opacity-40" />
      <span className="absolute bottom-4 left-4 font-display text-xs tracking-widest text-ember-glow/60">
        VIDEO
      </span>
      <span className="relative flex h-14 w-14 items-center justify-center rounded-full border border-ember-light/70 bg-ink/50 transition-transform duration-300 group-hover:scale-110 group-hover:bg-ember-light/20">
        <span className="ml-0.5 h-0 w-0 border-y-[8px] border-l-[13px] border-y-transparent border-l-ember-light" />
      </span>
    </button>
  );
}
