import { useRef } from "react";
import { ExternalLink, Star } from "lucide-react";
import { GithubIcon } from "./BrandIcons";
import { projects } from "@/config";
import SectionHeading from "./SectionHeading";
import { useHorizontalPinScroll } from "./useHorizontalPinScroll";

const gradients = [
  "from-violet-500/30 via-purple-600/10 to-transparent",
  "from-sky-500/30 via-blue-600/10 to-transparent",
  "from-emerald-500/30 via-teal-600/10 to-transparent",
  "from-amber-500/30 via-orange-600/10 to-transparent",
  "from-rose-500/30 via-pink-600/10 to-transparent",
];

function Projects() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);

  useHorizontalPinScroll(sectionRef, trackRef, "right");

  return (
    <section
      ref={sectionRef}
      id="projects"
      aria-label="Projects"
      className="relative h-svh overflow-hidden"
    >
      <div className="pointer-events-none absolute left-1/2 top-20 z-10 w-full max-w-6xl -translate-x-1/2 px-6 sm:left-16 sm:top-24 sm:w-auto sm:translate-x-0 sm:px-0">
        <SectionHeading
          eyebrow="Work"
          title="Projects"
          count={projects.length}
        />
      </div>

      <div
        ref={trackRef}
        className="flex h-full w-max items-center gap-6 pl-[6vw] pr-[12vw] sm:gap-8"
      >
        {projects.map((project, i) => (
          <article
            key={project.title}
            className="group flex h-[62vh] w-[85vw] shrink-0 flex-col overflow-hidden rounded-3xl border border-white/10 bg-white/4 shadow-2xl shadow-black/40 sm:w-[24vw]"
          >
            <div
              className={`relative flex h-28 shrink-0 items-end justify-between bg-linear-to-br ${gradients[i % gradients.length]} p-5`}
            >
              <span className="text-4xl font-black tracking-tight text-white/90">
                {project.title.charAt(0)}
              </span>
              {project.featured && (
                <span className="inline-flex items-center gap-1 rounded-full bg-amber-400/15 px-2.5 py-1 text-[0.6875rem] font-semibold text-amber-300 ring-1 ring-amber-400/30">
                  <Star className="size-3 fill-current" aria-hidden />
                  Featured
                </span>
              )}
            </div>

            <div className="flex min-h-0 flex-1 flex-col gap-3 overflow-y-auto p-5 sm:p-6 scrollbar-none [&::-webkit-scrollbar]:hidden">
              <h3 className="text-base font-semibold leading-snug text-white">
                {project.title}
              </h3>
              <p className="text-sm leading-relaxed text-zinc-400">
                {project.description}
              </p>
              <p className="text-xs uppercase tracking-wider text-zinc-500">
                Role — {project.role}
              </p>

              <div className="mt-auto flex flex-wrap gap-1.5 pt-1">
                {project.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md border border-white/10 bg-white/5 px-2 py-0.5 text-[0.6875rem] text-zinc-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="flex items-center gap-2 pt-2">
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-1.5 text-xs font-semibold text-zinc-950 transition-transform hover:scale-[1.03] active:scale-95"
                >
                  Live
                  <ExternalLink className="size-3.5" aria-hidden />
                </a>
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-semibold text-zinc-200 transition-colors hover:border-white/35 hover:bg-white/10"
                >
                  <GithubIcon className="size-3.5" aria-hidden />
                  Code
                </a>
              </div>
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

export default Projects;
