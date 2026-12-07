import type { Metadata } from "next";
import { experience, profile } from "@/data/profile";
import { projects } from "@/data/projects";
import { SITE_URL } from "@/lib/site";
import ResumeToolbar from "@/components/resume/ResumeToolbar";
import JsonLd from "@/components/JsonLd";
import { breadcrumbSchema, pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Résumé — Sahil Thakur, Full-Stack Developer & Software Engineer",
  description: `Résumé of ${profile.name}, full-stack developer and software engineer — experience, client projects, selected projects and skills. Download as PDF.`,
  path: "/resume",
  type: "profile",
});

/*
 * A plain, conventional résumé: one column, black on white, one typeface,
 * standard section order, short bullet points. It reads well on screen,
 * prints to A4 and parses cleanly in applicant-tracking systems.
 */

const host = (url: string) => url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");

// Bullet points per role. Facts only — taken from the projects and role descriptions on this site.
const ROLE_POINTS: Record<string, string[]> = {
  "Glide in Bir": [
    "Founded and built an all-in-one booking platform for paragliding in Bir Billing: tandem flights, courses, stays and travel in one flow.",
    "Real-time slot availability on PostgreSQL with Prisma; Razorpay checkout with QR-code tickets sent by email.",
    "Added an AI booking assistant with voice calls, and handle the product, design and deployment end to end.",
  ],
  Technodeft: [
    "Developed Magento 2 eCommerce solutions and custom modules for client stores.",
    "Built Laravel APIs, admin dashboards and backend systems for client projects.",
    "Worked on performance optimisation and scalable backend applications.",
  ],
  "Training & Internship": [
    "Web development training and internship covering HTML, CSS, JavaScript, PHP and databases.",
    "Built first real-world web projects, including WordPress sites.",
  ],
};

// Short versions of the client-project descriptions, so each fits on one line.
const CLIENT_LINE: Record<string, string> = {
  "Redbean Hospitality": "Corporate site redesigns, the founder's personal-brand sites and a role-based HR portal for eleven departments.",
  SanDisk: "Designed and built pages and components for the SanDisk website — category listings, product pages and campaigns.",
};

// The projects a reader should see, in order.
const SELECTED = ["kitchen-auto-pilot", "glideinbir-kart", "sahu-music", "site-craft", "quickcart"];

const SKILLS: { label: string; items: string }[] = [
  { label: "Languages", items: "TypeScript, JavaScript, PHP, Python, SQL, HTML, CSS" },
  { label: "Frontend", items: "React, Next.js, Tailwind CSS, Zustand, TanStack Query, GSAP, Framer Motion" },
  { label: "Backend", items: "Node.js, Express, NestJS, Laravel, FastAPI, REST APIs, GraphQL, WebSockets" },
  { label: "Databases", items: "PostgreSQL, MySQL, MongoDB, Redis, Prisma, Supabase, Firebase" },
  { label: "eCommerce", items: "Magento 2, Adobe Experience Manager, Razorpay, multi-vendor marketplaces" },
  { label: "Mobile", items: "React Native (Expo), Flutter" },
  { label: "Tools", items: "Git, GitHub, Docker, Vercel, Postman, Figma, AI APIs (Gemini, LLM / RAG)" },
];

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mt-6 print:mt-2.5">
      <h2 className="break-after-avoid border-b border-neutral-800 pb-1 text-[12.5px] font-bold tracking-[0.08em] text-neutral-900 uppercase print:text-[10px]">
        {title}
      </h2>
      <div className="mt-2.5 print:mt-1">{children}</div>
    </section>
  );
}

/** Title on the left, dates on the right. */
function Row({ left, right }: { left: React.ReactNode; right?: React.ReactNode }) {
  return (
    <div className="flex flex-wrap items-baseline justify-between gap-x-4">
      <h3 className="text-[13.5px] font-semibold text-neutral-950 print:text-[10.5px]">{left}</h3>
      {right && <span className="text-[12.5px] text-neutral-700 print:text-[9.5px]">{right}</span>}
    </div>
  );
}

const bullets = "mt-1 list-disc space-y-0.5 pl-5 marker:text-neutral-500 print:mt-0.5 print:space-y-0";
const meta = "mt-1 text-[12px] text-neutral-600 print:mt-0.5 print:text-[9.2px]";

export default function ResumePage() {
  const roles = experience.filter((e) => e.kind === "role");
  const clients = experience.filter((e) => e.kind === "client");
  const selected = SELECTED.map((slug) => projects.find((p) => p.slug === slug)).filter((p) => p !== undefined);

  const contact = [
    profile.location.split(",").slice(0, 2).join(","),
    { text: profile.email, href: `mailto:${profile.email}` },
    { text: host(SITE_URL), href: SITE_URL },
    ...profile.socials.map((s) => ({ text: host(s.href), href: s.href })),
  ];

  return (
    <main className="relative px-4 pt-32 pb-24 md:px-12 md:pt-40 print:p-0">
      <JsonLd data={breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Résumé", path: "/resume" }])} />
      <ResumeToolbar />

      <article
        id="resume"
        className="mx-auto max-w-[820px] bg-white px-6 py-10 font-sans text-[13px] leading-[1.55] text-neutral-800 shadow-[0_30px_80px_-30px_rgba(0,0,0,0.7)] md:px-14 md:py-12 print:max-w-none print:p-0 print:text-[9.3px] print:leading-[1.3] print:shadow-none"
      >
        {/* ---------- header ---------- */}
        <header className="text-center">
          <h1 className="text-[30px] font-bold tracking-tight text-neutral-950 print:text-[22px]">{profile.name}</h1>
          <p className="mt-0.5 text-[14.5px] font-medium text-neutral-800 print:text-[11px]">
            {profile.role} · Software Engineer
          </p>
          <p className="mt-2 flex flex-wrap justify-center gap-x-2 text-[12.5px] text-neutral-700 print:mt-1 print:text-[9.3px]">
            {contact.map((c, i) => (
              <span key={typeof c === "string" ? c : c.text} className="whitespace-nowrap">
                {i > 0 && <span className="mr-2 text-neutral-400">|</span>}
                {typeof c === "string" ? (
                  c
                ) : (
                  <a href={c.href} className="hover:underline">
                    {c.text}
                  </a>
                )}
              </span>
            ))}
          </p>
        </header>

        <Section title="Summary">
          <p>
            Full-stack developer with {profile.experienceYears} years of experience building web applications and
            eCommerce stores end to end. Three years on Magento 2 and Laravel; now building products with Next.js, React,
            TypeScript, Node.js, Laravel and React Native. Founder of Glide in Bir. {profile.status}.
          </p>
        </Section>

        <Section title="Experience">
          <ul className="space-y-3.5 print:space-y-1.5">
            {roles.map((e) => (
              <li key={e.company} className="break-inside-avoid">
                <Row
                  left={
                    <>
                      {e.role}
                      <span className="font-normal text-neutral-700"> — {e.company}</span>
                    </>
                  }
                  right={e.date.replace("—", "–")}
                />
                <ul className={bullets}>
                  {(ROLE_POINTS[e.company] ?? [e.description]).map((pt, i) => (
                    <li key={pt} className={e.company === "Training & Internship" && i > 0 ? "print:hidden" : undefined}>
                      {pt}
                    </li>
                  ))}
                </ul>
                <p className={meta}>
                  <span className="font-medium text-neutral-700">Tech:</span> {e.tech.join(", ")}
                </p>
              </li>
            ))}
          </ul>
        </Section>

        <Section title="Client Projects">
          <ul className="space-y-2.5 print:space-y-1">
            {clients.map((e) => {
              const p = e.slug ? projects.find((x) => x.slug === e.slug) : undefined;
              return (
                <li key={e.company} className="break-inside-avoid">
                  <Row
                    left={
                      <>
                        {e.company}
                        <span className="font-normal text-neutral-700"> — {e.role}</span>
                      </>
                    }
                    right={e.date.replace("—", "–")}
                  />
                  <p className="mt-0.5">{CLIENT_LINE[e.company] ?? e.description}</p>
                  <p className={meta}>
                    <span className="font-medium text-neutral-700">Tech:</span> {e.tech.join(", ")}
                    {p?.link && <> · {host(p.link)}</>}
                  </p>
                </li>
              );
            })}
          </ul>
        </Section>

        <Section title="Selected Projects">
          <ul className="space-y-3 print:space-y-1.5">
            {selected.map((p) => (
              <li key={p.slug} className="break-inside-avoid">
                <Row
                  left={
                    <>
                      {p.title}
                      <span className="font-normal text-neutral-700"> — {p.tagline}</span>
                    </>
                  }
                  right={p.year}
                />
                <ul className={bullets}>
                  {p.features.slice(0, 2).map((f, i) => (
                    <li key={f} className={i > 0 ? "print:hidden" : undefined}>
                      {f}
                    </li>
                  ))}
                </ul>
                <p className={meta}>
                  <span className="font-medium text-neutral-700">Tech:</span> {p.stack.flatMap((s) => s.items).slice(0, 6).join(", ")}
                  {p.link && (
                    <>
                      {" · "}
                      <a href={p.link} className="hover:underline">
                        {host(p.link)}
                      </a>
                    </>
                  )}
                </p>
              </li>
            ))}
          </ul>
          <p className="mt-2.5 text-[12px] text-neutral-600 print:mt-1.5 print:text-[9.2px]">
            More projects with screenshots and live links: {host(SITE_URL)}/work
          </p>
        </Section>

        <Section title="Skills">
          <dl className="space-y-0.5">
            {SKILLS.map((s) => (
              <div key={s.label} className="flex gap-2">
                <dt className="w-[92px] shrink-0 font-semibold text-neutral-900 print:w-[72px]">{s.label}</dt>
                <dd>{s.items}</dd>
              </div>
            ))}
          </dl>
        </Section>

        <Section title="Education & Languages">
          <ul className="space-y-1">
            {profile.education.map((ed) => (
              <li key={ed.title}>
                <Row
                  left={
                    <>
                      {ed.title}
                      {ed.school && <span className="font-normal text-neutral-700"> — {ed.school}</span>}
                    </>
                  }
                  right={ed.year?.replace("—", "–")}
                />
              </li>
            ))}
          </ul>
          <p className="mt-1">
            <span className="font-semibold text-neutral-900">Languages:</span> English, Hindi
          </p>
        </Section>
      </article>
    </main>
  );
}
