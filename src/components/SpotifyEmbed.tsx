"use client";

export default function MusicEmbed({ url }: { url: string }) {
  return (
    <div className="mt-8">
      <iframe
        src={url}
        width="100%"
        height="380"
        allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
        loading="lazy"
        className="rounded-xl border border-card-border"
        style={{ borderRadius: "12px" }}
      />
    </div>
  );
}
