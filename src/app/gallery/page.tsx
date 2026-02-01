import Image from "next/image";

const TOTAL_IMAGES = 62;

const photos = Array.from({ length: TOTAL_IMAGES }, (_, i) => ({
  src: `/gallery/${i + 1}.jpg`,
  alt: `Gallery portrait ${i + 1}`,
}));

export default function GalleryPage() {
  return (
    <main className="min-h-screen bg-black text-white">
      <header className="mx-auto max-w-6xl px-6 py-6">
        <h1 className="text-3xl font-bold">Gallery</h1>
        <p className="mt-2 text-gray-400">Portraits</p>
      </header>

      <section className="mx-auto max-w-6xl px-6 pb-20">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {photos.map((p) => (
            <div
              key={p.src}
              className="relative aspect-[3/4] overflow-hidden rounded-2xl border border-white/10"
            >
              <Image
                src={p.src}
                alt={p.alt}
                fill
                sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                className="object-cover"
              />
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
