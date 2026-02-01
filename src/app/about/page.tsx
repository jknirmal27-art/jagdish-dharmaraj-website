import Image from "next/image";

export default function AboutPage() {
  return (
    <main className="about">
      {/* HERO / HEADER */}
      <section className="hero">
        <div className="heroText">
          <p className="kicker">NADIGAR SANGAM / PRESS PROFILE</p>
          <h1>Lion Doctor Jagdish Dharmaraj</h1>
          <p className="subtitle">
            Actor • Research & Development (Police, Judiciary & Prison Systems) •
            Former Assistant Commissioner of Police
          </p>

          <ul className="meta">
            <li>
              <strong>Residence:</strong> Mylapore, Chennai (Own House)
            </li>
            <li>
              <strong>Memberships:</strong> Nadigar Sangam • Chinnathirai Nadigar
              Sangam (Television)
            </li>
            <li>
              <strong>Qualifications:</strong> MA, M.Phil, BA, PhD, PhD
            </li>
          </ul>
        </div>

        <div className="heroImage">
          <Image
            src="/headshot.jpg"
            alt="Lion Doctor Jagdish Dharmaraj"
            width={420}
            height={520}
            priority
          />
        </div>
      </section>

      {/* BIOGRAPHY */}
      <section className="section">
        <h2>Professional Biography</h2>

        <p>
          After completing Plus Two, I joined the Film Institute in 1980. Within
          three months, I received my first acting opportunity in the Tamil
          feature film <strong>Kadavuluku Oru Kadidam</strong>, where I played a
          student villain role involving stunt sequences and song appearances.
        </p>
{/* KADAVULUKU ORU KADIDAM IMAGES */}
<div className="imageGrid">
  <Image
    src="/kadavuluku-1.jpg"
    alt="Kadavuluku Oru Kadidam film still 1"
    width={500}
    height={350}
  />
  <Image
    src="/kadavuluku-2.jpg"
    alt="Kadavuluku Oru Kadidam film still 2"
    width={500}
    height={350}
  />
</div>

        <p>
          Due to parental pressure and circumstances, I temporarily discontinued
          my film career while pursuing university education. I later acted in
          films alongside Suman, Raghuvaran, and others.
        </p>
      </section>

      {/* NAYAGAN */}
      <section className="section">
        <h2>Nayagan (1986)</h2>

        <Image
          src="/nayagan.jpg"
          alt="Nayagan with Kamal Haasan"
          width={900}
          height={500}
          className="contentImage"
        />

        <p>
          I worked as an Assistant Director and acted in five scenes alongside
          Kamal Haasan in the iconic film Nayagan.
        </p>
      </section>

      {/* POLICE CAREER */}
      <section className="section highlight">
        <h2>Police Service</h2>

        <p>
          In 1987, I entered public service. I joined the Tamil Nadu Police Force
          as a Sub-Inspector of Police and served across Tamil Nadu. I retired in
          2018 as Assistant Commissioner of Police, last posted at Ashok Nagar.
        </p>

        <p>
          Alongside service, I appeared in 21 commercial advertisements produced
          by A.C. Films, including textile and consumer brands.
        </p>
      </section>

      {/* TELEVISION */}
      <section className="section">
        <h2>Television (Sun TV – Prime Time)</h2>

        <ul className="list">
          <li>
            <strong>Sivasakthi (2008)</strong> – Villain | 9:30 PM – 10:00 PM
          </li>
          <li>
            <strong>Udhiripookal (2013)</strong> – Villain | 100+ episodes
          </li>
          <li>
            <strong>Commissioner of Police (2020–2023)</strong> – 120 episodes
          </li>
        </ul>
      </section>

      {/* FILMS & R&D */}
      <section className="section highlight">
        <h2>Films & Research & Development</h2>

        <p>
          Post retirement, I have worked in approximately 55 films as an actor
          and R&amp;D specialist.
        </p>

        <ul className="list">
          <li>
            <strong>Jailer</strong> (Director: Nelson) – R&amp;D on police,
            judiciary, jail systems; costume inputs; acted with Rajinikanth.
            Honoured by Kalaignar Dr. Kalanidhi Maran with a Gold Coin &amp;
            Certificate.
          </li>
          <li>
            <strong>Mission</strong> (Director: L. Vijay) – R&amp;D; role as
            Superintendent of Prisons with Arun Vijay.
          </li>
        </ul>
      </section>

      {/* RECENT & UPCOMING */}
      <section className="section">
        <h2>Recent & Upcoming Releases</h2>

        <ul className="list">
          <li>Brother – Association President (with Jayam Ravi)</li>
          <li>Madras Mafia Company – Commissioner of Police (with Anand Raj)</li>
          <li>Mukuthi Amman – Commissioner of Police (with Nayanthara)</li>
          <li>
            Jolliya Iruntha Oruthan (JIO) – Comedy track (Director: M. Rajesh)
            with Jiiva
          </li>
          <li>Milo – Doctor role (with Suresh Menon)</li>
          <li>Violet Kanavu – Detective role</li>
          <li>Alaparai – Assistant Commissioner of Police</li>
        </ul>
      </section>

      {/* SPECIALISATION */}
      <section className="section highlight">
        <h2>Role Specialisation</h2>

        <ul className="list columns">
          <li>Police &amp; Judiciary Roles</li>
          <li>Villain Characters</li>
          <li>Authoritative Roles</li>
          <li>Comedy Character Roles</li>
          <li>R&amp;D Consultant for Films</li>
        </ul>
      </section>
    </main>
  );
}
