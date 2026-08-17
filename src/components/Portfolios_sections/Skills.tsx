import { useRef } from "react";
import { skills } from "@/config";
import SectionHeading from "./SectionHeading";
import { useSectionReveal } from "./useSectionReveal";

function Skills() {
  const sectionRef = useRef<HTMLElement | null>(null);

  useSectionReveal(sectionRef);

  return (
    <section
      ref={sectionRef}
      id="skills"
      aria-label="Skills"
      className="mx-auto max-w-6xl px-6 py-24 sm:py-32"
    >
      <div data-reveal>
        <SectionHeading
          eyebrow="Toolbox"
          title="Skills"
          count={skills.length}
        />
      </div>

      <div className="space-y-6">
        {skills.map((category) => (
          <div
            key={category.category}
            data-reveal
            className="rounded-2xl border border-white/10 bg-white/3 p-6 transition-colors hover:border-white/20 sm:p-8"
          >
            <h3 className="mb-5 text-sm font-semibold uppercase tracking-widest text-zinc-400">
              {category.category}
            </h3>
            <div className="flex flex-wrap gap-2.5">
              {category.items.map((skill) => (
                <span
                  key={skill.name}
                  className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-3.5 py-2 text-sm text-zinc-200 transition-colors hover:border-violet-400/40 hover:bg-violet-400/10"
                >
                  <span
                    className="size-1.5 rounded-full bg-violet-400"
                    aria-hidden
                  />
                  {skill.name}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Skills;
