import { useRef } from "react";
import { ArrowUpRight, Link2, Mail } from "lucide-react";
import type { ComponentType } from "react";
import { GithubIcon, LinkedinIcon, XIcon } from "./BrandIcons";
import { contact } from "@/config";
import SectionHeading from "./SectionHeading";
import { useSectionReveal } from "./useSectionReveal";

const socialIcons: Record<string, ComponentType<{ className?: string }>> = {
  GitHub: GithubIcon,
  LinkedIn: LinkedinIcon,
  Twitter: XIcon,
};

function Contact() {
  const sectionRef = useRef<HTMLElement | null>(null);

  useSectionReveal(sectionRef);

  return (
    <section
      ref={sectionRef}
      id="contact"
      aria-label="Contact"
      className="mx-auto max-w-6xl px-2 py-24 sm:py-32"
    >
      <div data-reveal>
        <SectionHeading eyebrow="Say hello" title="Contact" />
      </div>

      <div className="flex flex-col items-start gap-6 sm:flex-row sm:items-stretch">
        <a
          href={`mailto:${contact.email}`}
          data-reveal
          className="group flex flex-1 flex-col justify-center gap-2 rounded-2xl border border-white/10 bg-white/3 p-8 transition-colors hover:border-emerald-400/40 hover:bg-emerald-400/5"
        >
          <div className="grid size-12 place-items-center rounded-xl border border-white/10 bg-linear-to-br from-emerald-500/25 to-transparent">
            <Mail className="size-6 text-emerald-300" aria-hidden />
          </div>
          <p className="mt-2 text-sm uppercase tracking-widest text-zinc-500">
            Email
          </p>
          <p className="break-all text-lg font-semibold text-white group-hover:text-emerald-200">
            {contact.email}
          </p>
        </a>

        <div className="grid flex-1 gap-4">
          {contact.socials.map((social) => {
            const Icon = socialIcons[social.platform] ?? Link2;
            return (
              <a
                key={social.platform}
                href={social.url}
                target="_blank"
                rel="noreferrer"
                data-reveal
                className="group flex items-center justify-between gap-3 rounded-2xl border border-white/10 bg-white/3 p-5 transition-colors hover:border-violet-400/40 hover:bg-violet-400/5"
              >
                <span className="flex items-center gap-3">
                  <Icon
                    className="size-5 text-zinc-300 transition-colors group-hover:text-violet-300"
                    aria-hidden
                  />
                  <span className="text-base font-semibold text-white">
                    {social.platform}
                  </span>
                </span>
                <ArrowUpRight
                  className="size-4 text-zinc-500 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-violet-300"
                  aria-hidden
                />
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default Contact;
