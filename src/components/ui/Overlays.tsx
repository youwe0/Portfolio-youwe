"use client";
import { profile, books } from "@/data/profile";
import { useStore } from "@/lib/store";

const panel = "pointer-events-auto fixed z-30 animate-fadeUp rounded-2xl bg-paper p-5 text-charcoal shadow-2xl ring-1 ring-walnut/20 inset-x-3 bottom-20 md:inset-x-auto md:bottom-8 md:right-6 md:w-96";
const link = "min-h-11 inline-flex items-center rounded-full px-4 text-sm font-medium focus:outline-none focus-visible:ring-2 focus-visible:ring-mustard";

export function Overlays() {
  const view = useStore((s) => s.view);
  const exp = useStore((s) => s.activeExperience);
  const book = useStore((s) => s.activeBook);
  const back = useStore((s) => s.back);
  const e = exp !== null ? profile.experience[exp] : undefined;
  const b = book !== null ? books[book] : undefined;

  return (
    <>
      {view === "experience" && e && (
        <section role="dialog" aria-label={`${e.company} details`} className={panel}>
          <p className="text-xs uppercase tracking-widest text-terra">{e.dates}</p>
          <h2 className="font-display text-2xl">{e.company}</h2>
          <p className="text-teal">{e.title}</p>
          <p className="mt-3 text-sm leading-relaxed">{e.impact}</p>
          <button type="button" onClick={back} className={`${link} mt-4 bg-charcoal text-cream`}>Close</button>
        </section>
      )}
      {view === "shelf" && b && (
        <section role="dialog" aria-label={b.label} className={panel}>
          <p className="text-xs uppercase tracking-widest text-terra">{b.kind}</p>
          <h2 className="font-display text-2xl">{b.label}</h2>
          <button type="button" onClick={back} className={`${link} mt-4 bg-charcoal text-cream`}>Close</button>
        </section>
      )}
      {view === "hobbies" && (
        <section role="dialog" aria-label="Hobbies" className={panel}>
          <h2 className="font-display text-2xl">When I am not coding</h2>
          <ul className="mt-3 space-y-3">
            {profile.hobbies.map((h) => (
              <li key={h.name} className={`rounded-xl p-3 ${h.highlight ? "bg-mustard/30 ring-1 ring-mustard" : "bg-cream"}`}>
                <h3 className="font-semibold">{h.name}{h.highlight && <span className="ml-2 text-xs text-terra">Conqueror x4 · India top 100</span>}</h3>
                <p className="text-sm text-walnut">{h.detail}</p>
              </li>
            ))}
          </ul>
          <button type="button" onClick={back} className={`${link} mt-4 bg-charcoal text-cream`}>Close</button>
        </section>
      )}
      {view === "contact" && (
        <section role="dialog" aria-label="Contact" className={panel}>
          <h2 className="font-display text-2xl">Get in touch</h2>
          <p className="mt-1 text-sm text-walnut">{profile.pitch}</p>
          <div className="mt-4 flex flex-wrap gap-2">
            <a className={`${link} bg-terra text-paper`} href={`mailto:${profile.email}`}>{profile.email}</a>
            <a className={`${link} bg-teal text-paper`} href={profile.resume} download="resume.pdf">Resume (PDF)</a>
            <a className={`${link} bg-charcoal text-cream`} href={profile.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
            <a className={`${link} bg-charcoal text-cream`} href={profile.github} target="_blank" rel="noopener noreferrer">GitHub</a>
          </div>
        </section>
      )}
    </>
  );
}
