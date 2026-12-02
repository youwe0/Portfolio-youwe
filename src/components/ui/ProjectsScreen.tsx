"use client";
import { profile } from "@/data/profile";
import { useStore } from "@/lib/store";

/** The monitor's screen: about + projects + skills, rendered as CSS3D on the monitor glass (600 x 340). */
export function ProjectsScreen() {
  const back = useStore((s) => s.back);
  return (
    <div role="dialog" aria-label="About and projects" className="flex h-full w-full flex-col overflow-hidden rounded-[3px] bg-teal-deep text-cream">
      <header className="flex h-8 shrink-0 items-center gap-1.5 bg-charcoal px-3">
        <span className="h-2 w-2 rounded-full bg-terra" /><span className="h-2 w-2 rounded-full bg-mustard" /><span className="h-2 w-2 rounded-full bg-sage" />
        <span className="ml-2 truncate text-[10px] text-cream/60">~/{profile.name.toLowerCase().replace(/\s+/g, "-")}/projects</span>
        <button type="button" onClick={back} className="ml-auto h-5 shrink-0 rounded px-2 text-[9px] ring-1 ring-cream/30 hover:bg-cream/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-mustard">Back to room</button>
      </header>
      <div className="grid flex-1 grid-cols-[190px_1fr] gap-3 overflow-hidden p-3">
        <div className="overflow-y-auto pr-1">
          <h2 className="font-display text-lg leading-tight">{profile.name}</h2>
          <p className="text-[11px] text-mustard">{profile.role}</p>
          <p className="mt-1.5 text-[10px] leading-snug text-cream/85">{profile.about}</p>
          <h3 className="mt-3 text-[8px] uppercase tracking-widest text-brass">Skills</h3>
          <ul className="mt-1 flex flex-wrap gap-1">
            {profile.skills.map((s) => <li key={s} className="rounded-full bg-cream/10 px-1.5 py-0.5 text-[8px]">{s}</li>)}
          </ul>
        </div>
        <div className="overflow-y-auto pr-1">
          <h3 className="text-[8px] uppercase tracking-widest text-brass">Projects</h3>
          <ul className="mt-1 grid gap-1.5">
            {profile.projects.map((p) => (
              <li key={p.name} className="rounded bg-charcoal/50 p-2 ring-1 ring-cream/10">
                <a href={p.link} target="_blank" rel="noopener noreferrer" className="text-[11px] font-medium text-mustard underline-offset-2 hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-mustard">{p.name} &rarr;</a>
                <p className="mt-0.5 text-[9px] leading-snug text-cream/85">{p.description}</p>
                <p className="mt-0.5 text-[8px] text-sage">{p.tech.join(" · ")}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
