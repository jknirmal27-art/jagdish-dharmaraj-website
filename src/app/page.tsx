export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white">
      <header className="mx-auto max-w-6xl px-6 py-6 flex items-center justify-between">
        <div className="text-lg font-semibold tracking-tight">Lion Dr.Jagdish DharmaRaj MA., Mphil.,PGDBA.,PhD.,</div>
        <nav className="flex gap-5 text-sm text-gray-300">
          <a className="hover:text-white" href="/about">About</a>
          <a className="hover:text-white" href="/filmography">Filmography</a>
          <a className="hover:text-white" href="/gallery">Gallery</a>
          <a className="hover:text-white" href="/reel">Showreel</a>
          <a className="hover:text-white" href="/contact">Contact</a>
        </nav>
      </header>

      <section className="mx-auto max-w-6xl px-6 py-16 grid md:grid-cols-2 gap-10 items-center">
        <div>
          <p className="text-sm uppercase tracking-[0.2em] text-gray-400">
            Film • Television • Theatre
          </p>
          <h1 className="mt-4 text-5xl md:text-6xl font-bold tracking-tight">
  Jagadish Dharma
          </h1>
          <p className="mt-5 text-gray-300 leading-relaxed">
           Lion Doctor Jagdish Dharmaraj is an actor and R&D consultant known for authoritative police, judiciary, and prison-system realism in film and television.
          </p>

          <div className="mt-8 flex gap-3">
            <a
              href="/contact"
              className="rounded-full border border-white/30 px-6 py-3 font-semibold hover:bg-white hover:text-black transition"
            >
              Contact
            </a>
          </div>
        </div>

        <div className="md:justify-self-end">
          {/* Put a headshot at: /public/headshot.jpg */}
          <img
            src="/headshot.jpg"
            alt="Actor headshot"
            className="w-full max-w-md rounded-2xl border border-white/10 object-cover"
          />
        </div>
      </section>
    </main>
  );
}
