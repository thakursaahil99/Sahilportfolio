import { Fragment } from "react";
import type { Metadata } from "next";
import { experience, profile } from "@/data/profile";
import { projects } from "@/data/projects";
import github from "@/data/github-contributions.json";
import { SITE_URL } from "@/lib/site";
import ResumeToolbar from "@/components/resume/ResumeToolbar";
import JsonLd from "@/components/JsonLd";
import { breadcrumbSchema, pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Résumé — Sahil Thakur, Full-Stack Developer & Software Engineer",
  description: `Résumé of ${profile.name}, full-stack developer and software engineer: work experience, client projects, selected projects and technical skills. Download as PDF.`,
  path: "/resume",
  type: "profile",
});

/*
 * A plain, classic two-page résumé: white A4 sheets, one column, black text, section
 * headings with a rule under them. On screen (md and up) each sheet is laid out at its
 * printed size, so what you see is what the PDF looks like; on phones it simply flows.
 * Every line comes from facts already on this site (data/profile.ts, data/projects.ts).
 * When the content changes, re-export public/Sahil-Thakur-Resume.pdf from this page.
 */

const host = (url: string) => url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");
const dates = (date: string) => date.replace(/\s*—\s*/, " – ");
const job = (company: string) => experience.find((e) => e.company === company)!;
const project = (slug: string) => projects.find((p) => p.slug === slug)!;
// rounded down, so the résumé never claims more than the data shows
const commitsLabel = `${(Math.floor(github.commits / 100) * 100).toLocaleString("en-IN")}+`;

const SKILLS: { label: string; items: string }[] = [
  { label: "Languages", items: "JavaScript, TypeScript, PHP, Python, SQL, HTML, CSS" },
  { label: "Frontend", items: "React, Next.js, Tailwind CSS, Alpine.js, jQuery, Bootstrap, Framer Motion, GSAP, Three.js" },
  { label: "Backend", items: "Node.js, Express, NestJS, Laravel, FastAPI, REST APIs, GraphQL, JWT authentication" },
  { label: "eCommerce", items: "Magento 2 (themes, custom modules, REST API), Adobe Experience Manager, Razorpay" },
  { label: "Databases", items: "PostgreSQL, MySQL, MongoDB, Redis, Prisma, Supabase, Firebase" },
  { label: "Mobile", items: "React Native (Expo), Flutter, Capacitor, PWA" },
  { label: "Tools", items: "Git, GitHub, Docker, Vercel, Netlify, Postman, Figma, PHPUnit, Vitest, Playwright" },
];

const WORK: { company: string; place?: string; points: string[] }[] = [
  {
    company: "Glide in Bir",
    place: "Bir Billing, Himachal Pradesh",
    points: [
      "Built glideinbir.com: one booking flow for tandem flights, courses, hotels, camping, trekking and travel.",
      "Real-time slot availability on PostgreSQL with Prisma; Razorpay checkout with QR-code e-tickets by email.",
      "AI assistant that answers customer questions and takes voice calls. Built with Next.js and TypeScript.",
    ],
  },
  {
    company: "Technodeft",
    points: [
      "Developed Magento 2 storefronts, themes and custom modules for eCommerce clients.",
      "Built Laravel APIs, admin dashboards and backend systems.",
      "Worked on performance optimisation and scalable backend code for live applications.",
    ],
  },
  {
    company: "Training & Internship",
    points: [
      "Trained in HTML, CSS, JavaScript, PHP and databases, and built my first real projects in PHP and WordPress.",
    ],
  },
];

const CLIENTS: { company: string; points: string[] }[] = [
  {
    company: "SanDisk",
    points: [
      "Designer and developer on the SanDisk website for almost a year, on Adobe Experience Manager and Figma.",
      "Category listings with filters, sorting and compare; product pages with capacity options and specifications.",
      "Campaign banners and launch sections, responsive across desktop, tablet and mobile.",
    ],
  },
  {
    company: "Dell Store",
    points: [
      "Full-stack Magento 2 store with a custom catalog and checkout, GraphQL and a Tailwind CSS design system.",
    ],
  },
  {
    company: "PlantShed",
    points: ["Rebuilt the Magento 2 storefront frontend with Tailwind CSS and Alpine.js for faster, cleaner browsing."],
  },
  {
    company: "Redbean Hospitality",
    points: [
      "Corporate website and four Next.js / React redesigns, including a 3D version in React Three Fiber.",
      "Internal HR portal (Next.js, Express, MongoDB): tasks, leaves, salary and attendance for eleven departments.",
    ],
  },
];

const SELECTED: { slug: string; what: string; stack: string; points: string[] }[] = [
  {
    slug: "watchwise",
    what: "Face attendance and vehicle speed SaaS",
    stack: "React, TypeScript, MediaPipe, ONNX Runtime, Capacitor, Express, MongoDB",
    points: [
      "Multi-tenant SaaS: face, QR or PIN attendance, vehicle speed, a person finder and hand-controlled 3D holograms.",
      "One React codebase as website, PWA and Android / iOS apps; vision runs on the device and works offline.",
      "Privacy by design: consent per purpose, and only encrypted face templates are stored, never photos.",
    ],
  },
  {
    slug: "clipgenius-ai",
    what: "AI video clipping SaaS",
    stack: "Next.js, FastAPI, Celery, Redis, PostgreSQL, FFmpeg, faster-whisper, MediaPipe",
    points: [
      "Turns long videos into short clips: word-level transcription, LLM moment scoring and speaker face tracking.",
      "Browser editor for trim, split, crop and animated captions; MP4 export for Reels, Shorts and TikTok up to 4K.",
    ],
  },
  {
    slug: "glideinbir-kart",
    what: "Multi-vendor marketplace",
    stack: "Next.js, NestJS, Prisma, PostgreSQL, Redis, BullMQ, React Native",
    points: [
      "Storefront, seller dashboard and admin console in Next.js on a NestJS API with Redis caching and job queues.",
      "GST-inclusive pricing, PIN-code delivery, Razorpay and cash on delivery, plus a React Native app.",
    ],
  },
  {
    slug: "kitchen-auto-pilot",
    what: "Learning platform for a food academy",
    stack: "Next.js, Laravel, PostgreSQL, Expo",
    points: [
      "Marketing site, student portal, admin console and mobile app on one Laravel API, with OTP sign-in.",
      "Lesson player with progress tracking and certificates, in Hindi and English.",
    ],
  },
  {
    slug: "sahu-music",
    what: "Music streaming app",
    stack: "Next.js, Flutter, Node.js, Neon PostgreSQL",
    points: ["Web app, PWA and Flutter apps for Android and iOS with background audio, playlists and an admin console."],
  },
  {
    slug: "quickcart",
    what: "Magento 2 electronics store",
    stack: "Magento 2.4, PHP, MySQL, PHPUnit",
    points: ["Custom modules, a REST API and an admin sales dashboard, with 156 unit tests and no core files changed."],
  },
  {
    slug: "dustline",
    what: "3D car and bike showroom",
    stack: "JavaScript, three.js, GSAP",
    points: ["Scroll-driven 3D showroom with a live car configurator and side-by-side model compare."],
  },
];

/* ---------- pieces ---------- */

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mt-[4.6mm] first:mt-0">
      <h2 className="mb-[2mm] border-b border-black pb-[0.6mm] text-[12.5pt] font-bold tracking-[0.06em] text-black uppercase">
        {title}
      </h2>
      {children}
    </section>
  );
}

function Entry({
  title,
  org,
  date,
  link,
  children,
}: {
  title: string;
  org?: string;
  date?: string;
  link?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="mt-[2.6mm] break-inside-avoid first:mt-0">
      <div className="flex flex-wrap items-baseline justify-between gap-x-4">
        <h3 className="text-[11pt] text-black">
          <span className="font-bold">{title}</span>
          {org && <span>, {org}</span>}
        </h3>
        {date && <span className="text-[10.5pt] text-black">{date}</span>}
      </div>
      {link && (
        <a href={link} className="text-[10pt] text-[#1a4f8b] hover:underline">
          {host(link)}
        </a>
      )}
      {children}
    </div>
  );
}

function Points({ items }: { items: string[] }) {
  return (
    <ul className="mt-[0.6mm] list-disc space-y-[0.3mm] pl-[5mm] marker:text-black">
      {items.map((t) => (
        <li key={t}>{t}</li>
      ))}
    </ul>
  );
}

function Sheet({ children, page }: { children: React.ReactNode; page: number }) {
  return (
    <article
      aria-label={`Résumé, page ${page} of 2`}
      className="resume-sheet relative mx-auto w-full max-w-[210mm] bg-white px-6 py-8 text-[10.5pt] leading-[1.36] text-[#1a1a1a] md:h-[297mm] md:px-[16mm] md:pt-[12mm] md:pb-[14mm] print:h-[297mm] print:w-[210mm] print:max-w-none print:px-[16mm] print:pt-[12mm] print:pb-[14mm]"
      style={{ fontFamily: 'Calibri, Carlito, "Segoe UI", Arial, sans-serif' }}
    >
      {children}
      <p className="absolute right-[16mm] bottom-[6mm] hidden text-[9pt] text-[#666] md:block print:block">
        {profile.name} · Page {page} of 2
      </p>
    </article>
  );
}

/* ---------- page ---------- */

export default function ResumePage() {
  const contactLines: { text: string; href?: string }[][] = [
    [{ text: profile.location }, { text: profile.email, href: `mailto:${profile.email}` }],
    [{ text: host(SITE_URL), href: SITE_URL }, ...profile.socials.map((s) => ({ text: host(s.href), href: s.href }))],
  ];

  return (
    <main className="relative px-4 pt-32 pb-24 md:px-12 md:pt-40 print:p-0">
      <JsonLd data={breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Résumé", path: "/resume" }])} />
      <ResumeToolbar />

      <div id="resume" className="space-y-8 print:space-y-0">
        <Sheet page={1}>
          <header className="text-center">
            <h1 className="text-[24pt] leading-none font-bold tracking-[0.04em] text-black uppercase">{profile.name}</h1>
            <p className="mt-[1.6mm] text-[12.5pt] text-black">{profile.role}</p>
            {contactLines.map((line, n) => (
              <p key={n} className={`${n ? "mt-[0.4mm]" : "mt-[1.6mm]"} text-[10pt]`}>
                {line.map((c, i) => (
                  <Fragment key={c.text}>
                    {i > 0 && <span className="px-[1.6mm] text-[#888]">|</span>}
                    {c.href ? (
                      <a href={c.href} className="hover:underline">
                        {c.text}
                      </a>
                    ) : (
                      c.text
                    )}
                  </Fragment>
                ))}
              </p>
            ))}
          </header>

          <div className="mt-[5mm]">
            <Section title="Professional summary">
              <p>
                Full-stack developer with {profile.experienceYears} years of experience building websites, web applications and
                eCommerce stores, using Magento 2, Laravel and PHP for commerce and Next.js, React, Node.js and PostgreSQL for web
                apps. I designed and built pages for the SanDisk website, developed a Magento 2 store for Dell Store and founded
                Glide in Bir, a paragliding booking platform. {projects.length} projects shipped and {commitsLabel} GitHub commits
                in the last year.
              </p>
            </Section>

            <Section title="Technical skills">
              <dl className="grid grid-cols-[28mm_1fr] gap-x-[3mm] gap-y-[0.8mm]">
                {SKILLS.map((s) => (
                  <div key={s.label} className="contents">
                    <dt className="font-bold text-black">{s.label}</dt>
                    <dd>{s.items}</dd>
                  </div>
                ))}
              </dl>
            </Section>

            <Section title="Work experience">
              {WORK.map((w) => {
                const e = job(w.company);
                const org = w.company === "Training & Internship" ? undefined : [w.company, w.place].filter(Boolean).join(", ");
                return (
                  <Entry key={w.company} title={e.role} org={org} date={dates(e.date)}>
                    <Points items={w.points} />
                  </Entry>
                );
              })}
            </Section>

            <Section title="Client projects">
              {CLIENTS.map((c) => {
                const e = job(c.company);
                return (
                  <Entry key={c.company} title={c.company} org={e.role} date={dates(e.date)}>
                    <Points items={c.points} />
                  </Entry>
                );
              })}
            </Section>
          </div>
        </Sheet>

        <Sheet page={2}>
          <Section title="Selected projects">
            {SELECTED.map((s) => {
              const p = project(s.slug);
              return (
                <Entry key={s.slug} title={p.title} org={s.what} date={p.year} link={p.link}>
                  <p className="mt-[0.6mm] text-[10pt] italic">{s.stack}</p>
                  <Points items={s.points} />
                </Entry>
              );
            })}
          </Section>

          <Section title="Education">
            {profile.education.map((ed) => (
              <Entry key={ed.title} title={ed.title} org={ed.school || undefined} date={ed.year ? dates(ed.year) : undefined}>
                {null}
              </Entry>
            ))}
          </Section>

          <Section title="Additional information">
            <dl className="grid grid-cols-[28mm_1fr] gap-x-[3mm] gap-y-[0.8mm]">
              <dt className="font-bold text-black">Languages</dt>
              <dd>English, Hindi</dd>
              <dt className="font-bold text-black">Portfolio</dt>
              <dd>
                {projects.length} projects with case studies and live links at{" "}
                <a href={`${SITE_URL}/work`} className="text-[#1a4f8b] hover:underline">
                  {host(SITE_URL)}/work
                </a>
              </dd>
              <dt className="font-bold text-black">GitHub</dt>
              <dd>
                {github.total.toLocaleString("en-IN")} contributions in the last year at{" "}
                <a href={`https://github.com/${github.login}`} className="text-[#1a4f8b] hover:underline">
                  github.com/{github.login}
                </a>
              </dd>
              <dt className="font-bold text-black">Availability</dt>
              <dd>{profile.status}</dd>
            </dl>
          </Section>
        </Sheet>
      </div>
    </main>
  );
}
