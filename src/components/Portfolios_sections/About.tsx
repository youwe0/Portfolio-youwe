import { useState } from "react";
import { Briefcase, Download, MapPin } from "lucide-react";
import { about } from "@/config";
import Navbar from "../Navbar";
import ParticleText from "../UI_components/ParticleText/ParticleText";
import ScrollExpand from "../UI_components/ScrollExpand/ScrollExpand";

function About() {
  const [revealed, setRevealed] = useState(false);

  return (
    <section aria-label="About" id="about">
      <Navbar visible={revealed} />

      <ScrollExpand
        src="/hero.png"
        alt="Portrait of Yuvraj Singh with dramatic light rays"
        title="Scroll To Explore Portfolio"
        scrollHint="Scroll inside the frame"
        startWidth={15}
        startHeight={15}
        startRadius={16}
        endRadius={0}
        mediaZoom={2}
        scrollDistance={1.8}
        holdDistance={0.55}
        smoothing={0.1}
        overlayScrim={0.55}
        useWindowScroll
        onRevealChange={setRevealed}
      >
        <div className="flex h-full w-full flex-col items-center justify-safe-center gap-5 overflow-y-auto px-1 py-2 scrollbar-none [&::-webkit-scrollbar]:hidden sm:gap-7">
          <ParticleText
            text="Yuvraj Singh"
            active={revealed}
            className="w-full"
            style={{ height: "min(52vh, 480px)" }}
            color="#ffffff"
            highlightColor="#ffffff"
            fontSize="clamp(4rem, 10vw, 8.5rem)"
            fontWeight={800}
            particleSize={2.2}
            density={4}
            scatter={240}
            gatherDuration={1800}
            stagger={380}
            pointerRepel={70}
            repelRadius={140}
            idleDrift={0.8}
            glow
          />

          <div className="flex max-w-2xl flex-col items-center gap-3 sm:gap-4">
            {/* Role + availability */}
            <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-2">
              <h2 className="text-lg font-semibold tracking-tight sm:text-2xl">
                {about.role}
              </h2>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3 py-1 text-[0.6875rem] font-medium text-emerald-300 sm:text-xs">
                <span className="relative flex size-1.5">
                  <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex size-1.5 rounded-full bg-emerald-300" />
                </span>
                {about.availability}
              </span>
            </div>

            {/* Bio */}
            <p className="text-balance text-sm leading-relaxed text-zinc-300 sm:text-base">
              {about.bio}
            </p>

            {/* Stats */}
            <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3.5 py-1.5 text-xs text-zinc-200 backdrop-blur-sm">
                <MapPin className="size-3.5 text-zinc-400" aria-hidden />
                {about.location}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3.5 py-1.5 text-xs text-zinc-200 backdrop-blur-sm">
                <Briefcase className="size-3.5 text-zinc-400" aria-hidden />
                {about.yearsOfExperience}+ years of experience
              </span>
            </div>

            {/* Highlight skills */}
            <div className="flex flex-wrap items-center justify-center gap-2">
              {about.highlightSkills.map((skill) => (
                <span
                  key={skill}
                  className="rounded-md border border-white/10 bg-white/5 px-2.5 py-1 text-xs text-zinc-300 backdrop-blur-sm transition-colors hover:border-white/30 hover:text-white"
                >
                  {skill}
                </span>
              ))}
            </div>

            {/* CTA */}
            <a
              href={about.resumeUrl}
              download
              className="group mt-1 inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-zinc-950 shadow-lg shadow-black/30 transition-all hover:scale-[1.04] hover:shadow-white/20 active:scale-95"
            >
              <Download
                className="size-4 transition-transform group-hover:translate-y-0.5"
                aria-hidden
              />
              View Resume
            </a>
          </div>
        </div>
      </ScrollExpand>
    </section>
  );
}

export default About;
