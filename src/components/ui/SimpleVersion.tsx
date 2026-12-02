import { profile, books } from "@/data/profile";

const a = "underline decoration-terra underline-offset-2 hover:text-terra focus:outline-none focus-visible:ring-2 focus-visible:ring-mustard";

/** Plain, server-rendered version of all content: crawlers, screen readers, no-WebGL and reduced-motion users. */
export function SimpleVersion() {
  return (
    <div className="min-h-screen bg-cream text-charcoal">
      <div className="mx-auto max-w-3xl px-5 py-16">
        <header>
          <h1 className="font-display text-4xl font-bold">{profile.name}</h1>
          <p className="mt-1 text-xl text-teal">{profile.role}</p>
          <p className="mt-3 text-lg">{profile.pitch}</p>
          <p className="mt-4 flex flex-wrap gap-x-5 gap-y-2">
            <a className={a} href={`mailto:${profile.email}`}>{profile.email}</a>
            <a className={a} href={profile.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
            <a className={a} href={profile.github} target="_blank" rel="noopener noreferrer">GitHub</a>
            <a className={a} href={profile.resume} download>Resume (PDF)</a>
          </p>
        </header>
        <section aria-labelledby="about" className="mt-12">
          <h2 id="about" className="font-display text-2xl">About</h2>
          <p className="mt-2 leading-relaxed">{profile.about}</p>
        </section>
        <section aria-labelledby="exp" className="mt-12">
          <h2 id="exp" className="font-display text-2xl">Experience</h2>
          <ol className="mt-3 space-y-4 border-l-2 border-brass pl-5">
            {profile.experience.map((e) => (
              <li key={e.company + e.dates}>
                <p className="text-sm text-terra">{e.dates}</p>
                <h3 className="font-semibold">{e.title}, {e.company}</h3>
                <p>{e.impact}</p>
              </li>
            ))}
          </ol>
        </section>
        <section aria-labelledby="proj" className="mt-12">
          <h2 id="proj" className="font-display text-2xl">Projects</h2>
          <ul className="mt-3 grid gap-4 sm:grid-cols-2">
            {profile.projects.map((p) => (
              <li key={p.name} className="rounded-xl bg-paper p-4 ring-1 ring-walnut/15">
                <h3 className="font-semibold"><a className={a} href={p.link} target="_blank" rel="noopener noreferrer">{p.name}</a></h3>
                <p className="mt-1 text-sm">{p.description}</p>
                <p className="mt-2 text-xs text-teal">{p.tech.join(" · ")}</p>
              </li>
            ))}
          </ul>
        </section>
        <section aria-labelledby="hobbies" className="mt-12">
          <h2 id="hobbies" className="font-display text-2xl">Hobbies</h2>
          <ul className="mt-3 space-y-2">
            {profile.hobbies.map((h) => (
              <li key={h.name}><span className="font-semibold">{h.name}</span>: {h.detail}</li>
            ))}
          </ul>
        </section>
        <section aria-labelledby="skills" className="mt-12">
          <h2 id="skills" className="font-display text-2xl">Skills &amp; certificates</h2>
          <ul className="mt-3 flex flex-wrap gap-2">
            {books.map((b) => (
              <li key={b.label} className={`rounded-full px-3 py-1 text-sm ${b.kind === "skill" ? "bg-sage/40" : "bg-mustard/50"}`}>{b.label}</li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}
