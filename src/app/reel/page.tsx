"use client";

export default function Page() {
  const youtubeUrl = "https://youtu.be/I0AjSvdk7ZY";
  const embedUrl = toYouTubeEmbed(youtubeUrl);

  return (
    <main className="min-h-screen bg-black text-white">
      <header className="mx-auto max-w-6xl px-6 py-6">
        <h1 className="text-3xl font-bold">Showreel</h1>
      </header>

      <section className="mx-auto max-w-6xl px-6 py-10">
        {embedUrl ? (
          <div className="w-full max-w-4xl aspect-video mx-auto rounded-xl overflow-hidden border border-white/10">
            <iframe
              className="w-full h-full"
              src={embedUrl}
              title="Showreel video"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
            />
          </div>
        ) : (
          <p className="text-red-400 text-center">
            Unable to load YouTube video.
          </p>
        )}
      </section>
    </main>
  );
}

function toYouTubeEmbed(url?: string) {
  if (!url) return null;

  try {
    const u = new URL(url);

    // youtu.be/ID
    if (u.hostname.includes("youtu.be")) {
      const id = u.pathname.split("/").filter(Boolean)[0];
      return id ? `https://www.youtube.com/embed/${id}` : null;
    }

    // youtube.com/watch?v=ID
    const v = u.searchParams.get("v");
    if (v) return `https://www.youtube.com/embed/${v}`;

    // youtube.com/shorts/ID
    const parts = u.pathname.split("/").filter(Boolean);
    const shortsIndex = parts.indexOf("shorts");
    if (shortsIndex >= 0 && parts[shortsIndex + 1]) {
      return `https://www.youtube.com/embed/${parts[shortsIndex + 1]}`;
    }

    return null;
  } catch {
    return null;
  }
}
