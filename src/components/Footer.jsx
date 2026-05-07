import { socialLinks } from "@/data/socialLinks";

const links = [
  ["Home", "#home"],
  ["Why Hire Me", "#why-hire-me"],
  ["Skills", "#skills"],
  ["Projects", "#projects"],
  ["GitHub", "#github"],
  ["Contact", "#contact"],
];

export default function Footer() {
  return (
    <footer className="border-t border-white/10 px-5 py-8">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="font-heading text-lg font-bold text-white">Asad Chowdhury</p>
          <p className="mt-1 text-sm text-slate-500">Full Stack Web Developer</p>
        </div>
        <div className="flex flex-wrap gap-x-5 gap-y-3">
          {links.map(([label, href]) => (
            <a key={label} href={href} className="text-sm text-slate-400 transition hover:text-white">
              {label}
            </a>
          ))}
        </div>
        <div className="flex gap-3 text-slate-400">
          {socialLinks.map((link) => {
            const Icon = link.icon;

            return (
            <a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noreferrer"
              className="rounded-full border border-white/10 p-2.5 transition hover:border-cyan-300/40 hover:text-white"
              aria-label={link.label}
            >
              <Icon size={17} />
            </a>
            );
          })}
        </div>
      </div>
    </footer>
  );
}
