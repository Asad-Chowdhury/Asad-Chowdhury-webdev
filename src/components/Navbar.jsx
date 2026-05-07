"use client";

import { Menu, X } from "lucide-react";
import { useState } from "react";

const navItems = [
  ["Home", "#home"],
  ["Why Hire Me", "#why-hire-me"],
  ["Skills", "#skills"],
  ["Projects", "#projects"],
  ["GitHub", "#github"],
  ["Contact", "#contact"],
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#050816]/85 backdrop-blur-xl">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
        <a href="#home" className="flex items-center gap-3" aria-label="Asad Chowdhury home">
          <span className="text-xl font-bold text-slate-200 sm:text-center sm:inline">
            Asad Chowdhury
          </span>
        </a>

        <div className="hidden items-center gap-7 md:flex">
          {navItems.map(([label, href]) => (
            <a
              key={label}
              href={href}
              className="text-sm font-medium text-slate-400 transition hover:text-white"
            >
              {label}
            </a>
          ))}
        </div>

        <div className="hidden items-center gap-3 md:flex">
          <a
            href="#contact"
            className="rounded-full border border-white/10 px-4 py-2 text-sm font-semibold text-slate-200 transition hover:border-cyan-300/50 hover:text-white"
          >
            Hire Me
          </a>
        </div>

        <button
          type="button"
          className="grid size-10 place-items-center rounded-xl border border-white/10 text-slate-200 md:hidden"
          onClick={() => setOpen((value) => !value)}
          aria-label="Toggle navigation"
          aria-expanded={open}
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>

      {open ? (
        <div className="border-t border-white/10 bg-[#050816] px-5 py-4 md:hidden">
          <div className="mx-auto flex max-w-6xl flex-col gap-2">
            {navItems.map(([label, href]) => (
              <a
                key={label}
                href={href}
                className="rounded-xl px-3 py-3 text-sm font-medium text-slate-300 transition hover:bg-white/5 hover:text-white"
                onClick={() => setOpen(false)}
              >
                {label}
              </a>
            ))}
            <a
              href="#contact"
              className="mt-2 rounded-xl bg-gradient-to-r from-violet-500 to-blue-500 px-4 py-3 text-center text-sm font-semibold text-white"
              onClick={() => setOpen(false)}
            >
              Hire Me
            </a>
          </div>
        </div>
      ) : null}
    </header>
  );
}
