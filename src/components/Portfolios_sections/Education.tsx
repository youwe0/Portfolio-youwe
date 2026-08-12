import { useRef } from "react";
import { Award, BadgeCheck, ExternalLink, GraduationCap } from "lucide-react";
import { certifications, education } from "@/config";
import SectionHeading from "./SectionHeading";
import { useSectionReveal } from "./useSectionReveal";

function Education() {
  const sectionRef = useRef<HTMLElement | null>(null);

  useSectionReveal(sectionRef);

  return (
    <section
      ref={sectionRef}
      id="education"
      aria-label="Education and certifications"
      className="mx-auto max-w-6xl px-6 py-24 sm:py-32"
    >
      <div data-reveal>
        <SectionHeading eyebrow="Learning" title="Education" count={education.length} />
      </div>

      <div className="grid gap-5">
        {education.map((entry) => (
          <article
            key={`${entry.institution}-${entry.year}`}
            data-reveal
            className="flex flex-col items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-8 text-center transition-colors hover:border-white/20 sm:p-10"
          >
            <div className="grid size-14 place-items-center rounded-2xl border border-white/10 bg-gradient-to-br from-violet-500/25 to-transparent">
              <GraduationCap className="size-7 text-violet-300" aria-hidden />
            </div>
            <div className="space-y-1.5">
              <h3 className="text-xl font-semibold text-white sm:text-2xl">{entry.degree}</h3>
              <p className="text-zinc-400">{entry.institution}</p>
              <p className="inline-block rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-zinc-400">
                {entry.year}
              </p>
            </div>
          </article>
        ))}
      </div>

      {certifications.length > 0 && (
        <>
          <div data-reveal className="mt-16 sm:mt-20">
            <SectionHeading
              eyebrow="Credentials"
              title="Certifications"
              count={certifications.length}
            />
          </div>

          <div className="grid gap-5">
            {certifications.map((cert) => (
              <article
                key={cert.name}
                data-reveal
                className="flex flex-col gap-5 rounded-2xl border border-white/10 bg-white/[0.03] p-8 transition-colors hover:border-white/20 sm:flex-row sm:items-center sm:justify-between sm:p-10"
              >
                <div className="flex items-center gap-4">
                  <div className="grid size-14 shrink-0 place-items-center rounded-2xl border border-white/10 bg-gradient-to-br from-amber-500/25 to-transparent">
                    <Award className="size-7 text-amber-300" aria-hidden />
                  </div>
                  <div className="space-y-1">
                    <h3 className="flex items-center gap-2 text-lg font-semibold text-white sm:text-xl">
                      {cert.name}
                      <BadgeCheck className="size-5 shrink-0 text-emerald-400" aria-hidden />
                    </h3>
                    <p className="text-sm text-zinc-400">
                      {cert.issuer} · {cert.date}
                    </p>
                  </div>
                </div>

                <a
                  href={cert.credentialUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex w-fit items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs font-semibold text-zinc-200 transition-colors hover:border-white/35 hover:bg-white/10"
                >
                  Verify credential
                  <ExternalLink className="size-3.5" aria-hidden />
                </a>
              </article>
            ))}
          </div>
        </>
      )}
    </section>
  );
}

export default Education;
