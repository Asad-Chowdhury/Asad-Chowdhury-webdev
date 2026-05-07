import "./globals.css";

export const metadata = {
  title: {
    default: "Asad Chowdhury | Full Stack Web Developer",
    template: "%s | Asad Chowdhury",
  },
  description:
    "Portfolio of Asad Chowdhury, a full stack web developer building React, Next.js, Node.js, MongoDB, and Tailwind CSS applications for SaaS and product teams.",
  keywords: [
    "Asad Chowdhury",
    "Full Stack Web Developer",
    "React Developer",
    "Next.js Developer",
    "Frontend Developer",
    "SaaS UI Developer",
    "JavaScript Developer",
    "Node.js Developer",
    "MongoDB Developer",
    "Tailwind CSS",
    "Vercel",
    "Web Developer Portfolio",
  ],
  authors: [{ name: "Asad Chowdhury", url: "https://github.com/Asad-Chowdhury" }],
  creator: "Asad Chowdhury",
  publisher: "Asad Chowdhury",
  category: "technology",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    title: "Asad Chowdhury | Full Stack Web Developer",
    description:
      "React, Next.js, Node.js, MongoDB, and Tailwind CSS portfolio focused on deployable web applications, SaaS product UI, and full stack workflows.",
    type: "website",
    locale: "en_US",
    siteName: "Asad Chowdhury Portfolio",
  },
  twitter: {
    card: "summary",
    title: "Asad Chowdhury | Full Stack Web Developer",
    description:
      "React, Next.js, Node.js, MongoDB, and Tailwind CSS portfolio focused on deployable web applications and SaaS product UI.",
  },
  icons: {
    icon: [{ url: "/icon.svg", type: "image/svg+xml" }],
    shortcut: ["/icon.svg"],
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className="h-full scroll-smooth antialiased"
    >
      <body className="min-h-full bg-[#050816] font-sans text-slate-100">{children}</body>
    </html>
  );
}
