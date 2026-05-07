"use client";

import Marquee from "react-fast-marquee";
import { techLogos } from "@/data/skills";

export default function TechMarquee() {
  return (
    <section className="border-y border-white/10 bg-[#08111f] py-5">
      <Marquee autoFill pauseOnHover speed={42} gradient gradientColor="#08111f">
        {techLogos.map((tech) => (
          <div
            key={tech.name}
            className="mx-3 inline-flex min-w-40 items-center justify-center gap-3 rounded-full border border-white/10 bg-white/[0.04] px-5 py-3 text-sm font-semibold text-slate-200 transition hover:border-cyan-300/35 hover:bg-white/[0.07]"
          >
            <tech.icon
              aria-hidden="true"
              className="size-6 shrink-0"
              style={{ color: tech.color }}
            />
            <span>{tech.name}</span>
          </div>
        ))}
      </Marquee>
    </section>
  );
}
