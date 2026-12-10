"use client";

// Same component Selmo's own storefront uses for a merchant's hero banner —
// copied here (not imported — Luxe Layers is a deliberately separate
// codebase, see README) since a self-hosted video needs the same real
// <video> handling a YouTube/Instagram/TikTok link would.
type Kind = "youtube" | "video" | "image";

function detect(url: string): { kind: Kind; youtubeId?: string } {
  const u = url.trim();
  const yt = u.match(/(?:youtube\.com\/(?:watch\?v=|shorts\/|embed\/)|youtu\.be\/)([a-zA-Z0-9_-]{6,})/);
  if (yt) return { kind: "youtube", youtubeId: yt[1] };
  if (/\.(mp4|webm|mov|m4v)(\?.*)?$/i.test(u)) return { kind: "video" };
  return { kind: "image" };
}

export function HeroMedia({ url, className = "" }: { url: string; className?: string }) {
  const { kind, youtubeId } = detect(url);

  if (kind === "youtube" && youtubeId) {
    return (
      <div className={`overflow-hidden ${className}`}>
        <iframe
          className="pointer-events-none absolute left-1/2 top-1/2 h-full w-full -translate-x-1/2 -translate-y-1/2 scale-150"
          src={`https://www.youtube-nocookie.com/embed/${youtubeId}?autoplay=1&mute=1&loop=1&playlist=${youtubeId}&controls=0&playsinline=1&modestbranding=1&rel=0`}
          title="Hero video"
          allow="autoplay; encrypted-media"
          frameBorder={0}
        />
      </div>
    );
  }

  if (kind === "video") {
    return (
      <div className={`overflow-hidden ${className}`}>
        {/* eslint-disable-next-line jsx-a11y/media-has-caption */}
        <video
          className="pointer-events-none absolute inset-0 h-full w-full object-cover"
          src={url}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
        />
      </div>
    );
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={url} alt="" className={`h-full w-full object-cover ${className}`} />
  );
}
