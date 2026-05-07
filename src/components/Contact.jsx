"use client";

import { useState } from "react";

const EMAIL = "asad.ami@gmail.com";
const WHATSAPP_URL = "https://wa.me/8801886860089";

const socialCards = [
  {
    type: "email",
    name: "Email",
    value: EMAIL,
    action: "Copy",
    badge: "Preferred",
    accent: "border-blue-500/40",
  },
  {
    type: "whatsapp",
    name: "WhatsApp",
    value: "+880 1886 860089",
    action: "Chat",
    href: WHATSAPP_URL,
    badge: "Quick reply",
    accent: "border-green-500/40",
  },
  {
    type: "github",
    name: "GitHub",
    value: "github.com/Asad-Chowdhury",
    action: "View",
    href: "https://github.com/Asad-Chowdhury",
  },
  {
    type: "linkedin",
    name: "LinkedIn",
    value: "linkedin.com/in/asadchowdhury",
    action: "View",
    href: "https://www.linkedin.com/in/asadchowdhury/",
  },
  {
    type: "upwork",
    name: "Upwork",
    value: "Available for freelance projects",
    action: "View",
    href: "https://www.upwork.com/freelancers/~0104b3b0e36cd4ac49",
    freelanceOnly: true,
  },
];

function ContactIcon({ type }) {
  const commonProps = {
    width: 16,
    height: 16,
    viewBox: "0 0 16 16",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg",
    className: "text-teal-400",
    "aria-hidden": "true",
  };

  if (type === "email") {
    return (
      <svg {...commonProps}>
        <path
          d="M2.5 4.5C2.5 3.9 2.9 3.5 3.5 3.5H12.5C13.1 3.5 13.5 3.9 13.5 4.5V11.5C13.5 12.1 13.1 12.5 12.5 12.5H3.5C2.9 12.5 2.5 12.1 2.5 11.5V4.5Z"
          stroke="currentColor"
          strokeWidth="1.5"
        />
        <path
          d="M3 4.5L8 8.4L13 4.5"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  if (type === "whatsapp") {
    return (
      <svg {...commonProps}>
        <path
          d="M3.2 13L3.9 10.6C3.3 9.8 3 8.9 3 7.9C3 5.2 5.2 3 7.9 3C10.6 3 12.8 5.2 12.8 7.9C12.8 10.6 10.6 12.8 7.9 12.8C7 12.8 6.2 12.6 5.5 12.1L3.2 13Z"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        <path
          d="M6.5 6.1C6.6 7.6 8.2 9 9.7 9.3L10.4 8.6"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  if (type === "linkedin") {
    return (
      <svg {...commonProps}>
        <path
          d="M3.2 6.6V12.5M3.2 3.5V3.6M6.4 12.5V6.6M6.4 8.8C6.4 7.5 7.2 6.5 8.7 6.5C10.2 6.5 11.2 7.5 11.2 9.1V12.5"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  if (type === "upwork") {
    return (
      <svg {...commonProps}>
        <path
          d="M3 5.2V8.8C3 10.1 3.9 11 5.1 11C6.3 11 7.2 10.1 7.2 8.8V5.2M7.2 8.1C7.9 6.2 9.1 5 10.4 5C11.7 5 12.8 6.1 12.8 7.5C12.8 8.9 11.7 10 10.4 10C9.4 10 8.5 9.4 7.8 8.5"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  return (
    <svg {...commonProps}>
      <path
        d="M8 2.5C5 2.5 2.5 5 2.5 8C2.5 10.4 4.1 12.5 6.3 13.2M9.7 13.2C11.9 12.5 13.5 10.4 13.5 8C13.5 5 11 2.5 8 2.5ZM6.5 13V11.6C6.5 11.2 6.2 10.9 5.8 10.9H5.3M9.5 13V10.8C9.5 10.4 9.8 10.1 10.2 10.1H10.8"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

function SendIcon() {
  return (
    <svg width="17" height="17" viewBox="0 0 17 17" fill="none" aria-hidden="true">
      <path
        d="M14.2 2.8L7.7 9.3M14.2 2.8L10.1 14.2L7.7 9.3M14.2 2.8L2.8 6.9L7.7 9.3"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function Contact() {
  const [mode, setMode] = useState("hiring");
  const [copied, setCopied] = useState(false);
  const isFreelance = mode === "freelance";

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      setCopied(false);
    }
  }

  const visibleCards = socialCards.filter((card) => !card.freelanceOnly || isFreelance);

  return (
    <section id="contact" className="bg-slate-950 px-5 py-24">
      <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-2">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.22em] text-slate-500">
            Contact
          </p>
          <h2 className="mt-4 font-heading text-3xl font-bold leading-tight text-white sm:text-4xl">
            Ready when you are.
          </h2>
          <p className="mt-5 text-base leading-8 text-slate-400 sm:text-lg">
            Role fit, project walkthrough, or just a quick intro - any of those works.
          </p>

          <div className="mt-8 inline-flex rounded-full border border-slate-700/40 bg-slate-900 p-1">
            {[
              ["hiring", "Hiring"],
              ["freelance", "Freelance"],
            ].map(([value, label]) => {
              const isActive = mode === value;

              return (
                <button
                  key={value}
                  type="button"
                  onClick={() => setMode(value)}
                  className={`min-h-10 rounded-full px-5 text-sm font-semibold transition ${
                    isActive
                      ? "bg-gradient-to-r from-teal-400 to-blue-500 text-slate-950"
                      : "text-slate-400 hover:text-white"
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>

          <div className="mt-8 grid gap-3">
            {visibleCards.map((card) => {
              const content = (
                <>
                  <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-slate-800">
                    <ContactIcon type={card.type} />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="flex flex-wrap items-center gap-2">
                      <span className="text-sm font-semibold text-white">{card.name}</span>
                      {card.badge ? (
                        <span className="rounded-full border border-slate-700/40 bg-slate-800 px-2 py-0.5 text-[11px] font-medium text-slate-300">
                          {card.badge}
                        </span>
                      ) : null}
                    </span>
                    <span className="mt-1 block truncate text-sm text-slate-400">
                      {card.value}
                    </span>
                  </span>
                  <span className="shrink-0 text-xs font-semibold text-slate-500">
                    {card.type === "email" && copied ? "Copied!" : `${card.action} ↗`}
                  </span>
                </>
              );

              const className = `flex w-full items-center gap-4 rounded-2xl border ${
                card.accent || "border-slate-700/40"
              } bg-slate-900 p-4 text-left transition hover:border-slate-600`;

              if (card.type === "email") {
                return (
                  <button key={card.name} type="button" onClick={copyEmail} className={className}>
                    {content}
                  </button>
                );
              }

              return (
                <a
                  key={card.name}
                  href={card.href}
                  target="_blank"
                  rel="noreferrer"
                  className={className}
                >
                  {content}
                </a>
              );
            })}
          </div>
        </div>

        <form className="rounded-2xl border border-slate-700/40 bg-slate-900 p-6">
          <div>
            <h3 className="font-heading text-2xl font-semibold text-white">
              {isFreelance ? "Tell me about the project" : "Send a message"}
            </h3>
            <p className="mt-2 text-sm leading-6 text-slate-400">
              {isFreelance
                ? "Fixed rate or hourly - happy to discuss either."
                : "I reply within 24 hours."}
            </p>
          </div>

          <div className="mt-6 grid gap-5 sm:grid-cols-2">
            <label className="grid gap-2 text-sm font-medium text-slate-300">
              Name
              <input
                className="min-h-12 rounded-xl border border-slate-700/40 bg-slate-950 px-4 text-slate-100 outline-none transition placeholder:text-slate-600 focus:border-teal-300/50"
                placeholder="Your name"
                type="text"
              />
            </label>
            <label className="grid gap-2 text-sm font-medium text-slate-300">
              Email
              <input
                className="min-h-12 rounded-xl border border-slate-700/40 bg-slate-950 px-4 text-slate-100 outline-none transition placeholder:text-slate-600 focus:border-teal-300/50"
                placeholder="you@company.com"
                type="email"
              />
            </label>
          </div>

          <label className="mt-5 grid gap-2 text-sm font-medium text-slate-300">
            {isFreelance ? "Project type" : "Role or company"}
            <input
              className="min-h-12 rounded-xl border border-slate-700/40 bg-slate-950 px-4 text-slate-100 outline-none transition placeholder:text-slate-600 focus:border-teal-300/50"
              placeholder={isFreelance ? "Dashboard, SaaS UI, API integration..." : "Frontend Developer at Acme"}
              type="text"
            />
          </label>

          <label className="mt-5 grid gap-2 text-sm font-medium text-slate-300">
            Message
            <textarea
              className="min-h-36 rounded-xl border border-slate-700/40 bg-slate-950 px-4 py-3 text-slate-100 outline-none transition placeholder:text-slate-600 focus:border-teal-300/50"
              placeholder="Tell me what role, project, or interview details you want to discuss."
            />
          </label>

          <button
            type="button"
            className="mt-6 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-teal-400 to-blue-500 px-6 text-sm font-semibold text-slate-950 transition hover:scale-[1.01]"
          >
            Send message
            <SendIcon />
          </button>

          <p className="mt-4 text-center text-sm text-slate-500">
            I reply within 24 hours - usually faster.
          </p>
        </form>
      </div>
    </section>
  );
}
