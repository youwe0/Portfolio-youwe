import { useMemo, useRef } from "react";
import { skills } from "@/config";
import type { SkillCategory } from "@/config";
import LogoLoop from "../UI_components/LogoLoop";
import SectionHeading from "./SectionHeading";
import { useSectionReveal } from "./useSectionReveal";

interface SkillMarqueeProps {
  category: SkillCategory;
  align: "left" | "right";
}

function SkillMarquee({ category, align }: SkillMarqueeProps) {
  const logos = useMemo(
    () =>
      category.items.map((skill) => ({
        node: (
          <span className="inline-flex items-center gap-2.5 rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-sm font-medium text-zinc-200">
            <skill.icon className="size-4 text-violet-400" aria-hidden />
            {skill.name}
          </span>
        ),
        title: skill.name,
      })),
    [category],
  );

  return (
    <div
      data-reveal
      className={`rounded-2xl border border-white/10 bg-white/3 p-6 transition-colors hover:border-white/20 sm:p-8 ${
        align === "right" ? "md:ml-auto" : "md:mr-auto"
      } md:w-[75%]`}
    >
      <h3 className="mb-5 text-sm font-semibold uppercase tracking-widest text-zinc-400">
        {category.category}
      </h3>
      <LogoLoop
        logos={logos}
        speed={90}
        direction={align === "right" ? "right" : "left"}
        logoHeight={40}
        gap={20}
        scaleOnHover
        fadeOut
        fadeOutColor="#101012"
        ariaLabel={`${category.category} skills`}
      />
    </div>
  );
}

function Skills() {
  const sectionRef = useRef<HTMLElement | null>(null);

  useSectionReveal(sectionRef);

  return (
    <section
      ref={sectionRef}
      id="skills"
      aria-label="Skills"
      className="mx-auto max-w-6xl px-2 py-24 sm:py-32"
    >
      <div data-reveal>
        <SectionHeading
          eyebrow="Toolbox"
          title="Skills"
          count={skills.length}
        />
      </div>

      <div className="space-y-6">
        {skills.map((category, index) => (
          <SkillMarquee
            key={category.category}
            category={category}
            align={index % 2 === 0 ? "left" : "right"}
          />
        ))}
      </div>
    </section>
  );
}

export default Skills;
