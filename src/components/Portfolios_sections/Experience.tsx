import { useRef } from "react";
import { Building2, CalendarRange, Check, MapPin } from "lucide-react";
import { experience } from "@/config";
import SectionHeading from "./SectionHeading";
import { useHorizontalPinScroll } from "./useHorizontalPinScroll";

function Experience() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);

  useHorizontalPinScroll(sectionRef, trackRef);

  return (
    <section
      ref={sectionRef}
      id="experience"
      aria-label="Experience"
      className="relative h-svh overflow-hidden"
    >
      <div className="pointer-events-none absolute left-1/2 top-20 z-10 w-full max-w-6xl -translate-x-1/2 px-6 sm:left-16 sm:top-24 sm:w-auto sm:translate-x-0 sm:px-0">
        <SectionHeading
          eyebrow="Career"
          title="Experience"
          count={experience.length}
        />
      </div>

      <div
        ref={trackRef}
        className="flex h-full w-max items-center gap-6 pl-[6vw] pr-[12vw] sm:gap-10"
      >
        {experience.map((job) => (
          <article
            key={job.company}
            className="flex h-[60vh] w-[85vw] shrink-0 flex-col overflow-y-auto rounded-3xl border border-white/10 bg-white/4 p-6 shadow-2xl shadow-black/40 sm:w-[70vw] sm:p-8 scrollbar-none [&::-webkit-scrollbar]:hidden"
          >
            <div className="flex items-center gap-3">
              <div className="grid size-11 shrink-0 place-items-center rounded-xl border border-white/10 bg-linear-to-br from-white/10 to-white/5">
                <Building2 className="size-5 text-zinc-300" aria-hidden />
              </div>
              <div className="min-w-0">
                <h3 className="truncate text-lg font-semibold text-white">
                  {job.company}
                </h3>
                <p className="truncate text-sm text-zinc-400">{job.role}</p>
              </div>
            </div>

            <div className="mt-4 flex flex-wrap items-center gap-2 text-xs text-zinc-400">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3 py-1">
                <CalendarRange className="size-3.5" aria-hidden />
                {job.startDate} – {job.endDate}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3 py-1">
                <MapPin className="size-3.5" aria-hidden />
                {job.location}
              </span>
            </div>

            <ul className="mt-5 space-y-2">
              {job.description.map((line) => (
                <li
                  key={line}
                  className="flex gap-2.5 text-sm leading-relaxed text-zinc-300"
                >
                  <Check
                    className="mt-0.5 size-4 shrink-0 text-emerald-400"
                    aria-hidden
                  />
                  {line}
                </li>
              ))}
            </ul>

            <div className="mt-auto flex flex-wrap gap-2 pt-5">
              {job.techStack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-md border border-white/10 bg-white/5 px-2.5 py-1 text-xs text-zinc-300"
                >
                  {tech}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>

      <p className="pointer-events-none absolute bottom-6 left-1/2 z-10 -translate-x-1/2 text-xs uppercase tracking-[0.3em] text-zinc-500">
        Scroll to explore →
      </p>
    </section>
  );
}

export default Experience;
