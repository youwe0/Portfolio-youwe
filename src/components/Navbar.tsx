import { useEffect, useState } from "react";
import { Download, Menu, X } from "lucide-react";
import { about } from "@/config";

const navLinks = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
];

interface NavbarProps {
  visible: boolean;
}

function Navbar({ visible }: NavbarProps) {
  const [open, setOpen] = useState(false);

  // Close the mobile menu if the navbar hides (e.g. scrolled back up
  // past the reveal) so it doesn't pop open unexpectedly later.
  useEffect(() => {
    if (!visible) setOpen(false);
  }, [visible]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 flex justify-center px-4 pt-4 transition-all duration-700 ease-out ${
        visible
          ? "visible translate-y-0 opacity-100"
          : "invisible pointer-events-none -translate-y-10 opacity-0"
      }`}
    >
      <nav className="w-full max-w-4xl rounded-2xl border border-white/15 bg-white/10 px-4 py-3 shadow-2xl shadow-black/40 backdrop-blur-2xl">
        <div className="flex items-center justify-between gap-4">
          <a
            href="#top"
            onClick={() => setOpen(false)}
            className="flex shrink-0 items-center gap-2.5"
          >
            <span className="grid size-9 place-items-center rounded-xl bg-linear-to-br from-violet-400 to-fuchsia-500 text-sm font-black text-white shadow-lg shadow-violet-500/30">
              Y
            </span>
            <span className="text-base font-bold tracking-tight text-white">
              YOUWE
            </span>
          </a>

          <ul className="hidden items-center gap-1 md:flex">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="rounded-full px-3.5 py-2 text-sm font-medium text-zinc-300 transition-colors hover:bg-white/10 hover:text-white"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex shrink-0 items-center gap-2">
            <a
              href={about.resumeUrl}
              download
              className="hidden items-center gap-1.5 rounded-full bg-white px-4 py-2 text-sm font-semibold text-zinc-950 transition-transform hover:scale-[1.04] active:scale-95 sm:inline-flex"
            >
              <Download className="size-3.5" aria-hidden />
              Resume
            </a>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              className="grid size-9 place-items-center rounded-full border border-white/15 bg-white/5 text-white transition-colors hover:bg-white/10 md:hidden"
            >
              {open ? (
                <X className="size-4" aria-hidden />
              ) : (
                <Menu className="size-4" aria-hidden />
              )}
            </button>
          </div>
        </div>

        <div
          className={`grid overflow-hidden transition-all duration-300 ease-out md:hidden ${
            open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
          }`}
        >
          <div className="min-h-0">
            <ul className="mt-3 flex flex-col gap-1 border-t border-white/10 pt-3">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="block rounded-lg px-3 py-2.5 text-sm font-medium text-zinc-200 transition-colors hover:bg-white/10 hover:text-white"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href={about.resumeUrl}
                  download
                  onClick={() => setOpen(false)}
                  className="mt-1 inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-2 text-sm font-semibold text-zinc-950 transition-transform hover:scale-[1.03] active:scale-95"
                >
                  <Download className="size-3.5" aria-hidden />
                  Resume
                </a>
              </li>
            </ul>
          </div>
        </div>
      </nav>
    </header>
  );
}

export default Navbar;
