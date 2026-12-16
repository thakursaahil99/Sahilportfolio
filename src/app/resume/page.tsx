import type { Metadata } from "next";
import { experience, profile } from "@/data/profile";
import { projects } from "@/data/projects";
import { SITE_URL } from "@/lib/site";
import ResumeToolbar from "@/components/resume/ResumeToolbar";
import JsonLd from "@/components/JsonLd";
import { breadcrumbSchema, pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Résumé — Sahil Thakur, Full-Stack Developer & Software Engineer",
  description: `Résumé of ${profile.name}, full-stack developer and software engineer — experience, client work, selected projects and skills. Download as PDF.`,
  path: "/resume",
  type: "profile",
});

/*
 * One A4 sheet: a navy header, the story on the left, a quiet skills column on
 * the right. On screen (md and up) it is laid out at its printed size, so what
 * you see is what the PDF looks like; on phones the columns stack.
 * When the content changes, re-export public/Sahil-Thakur-Resume.pdf from this page.
 */

const host = (url: string) => url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");
const dates = (date: string) => date.replace("—", "–");

// What each role came down to. Facts only — from the projects and role descriptions on this site.
const ROLE_POINTS: Record<string, string[]> = {
  "Glide in Bir": [
    "Built a booking platform for flights, courses, stays and travel, end to end.",
    "Live slot availability on PostgreSQL, Razorpay payments, QR-code e-tickets.",
    "AI assistant that answers questions and takes voice calls.",
  ],
  Technodeft: [
    "Developed Magento 2 stores and custom modules for eCommerce clients.",
    "Built Laravel APIs, admin dashboards and backend systems.",
  ],
  "Training & Internship": ["Learned web development by building real PHP and WordPress sites."],
};

const CLIENT_LINE: Record<string, string> = {
  "Redbean Hospitality": "Corporate site redesigns and an HR portal for eleven departments.",
  "Dell Store": "Full-stack Magento 2 store with a custom catalog and checkout.",
  SanDisk: "Designed and built category, product and campaign pages.",
  PlantShed: "Rebuilt the storefront of a plant eCommerce brand on Magento 2.",
};

const SELECTED: { slug: string; line: string }[] = [
  { slug: "kitchen-auto-pilot", line: "Website, student portal, admin and mobile app on one Laravel API." },
  { slug: "glideinbir-kart", line: "Multi-vendor store with seller dashboard, NestJS API and React Native app." },
  { slug: "sahu-music", line: "Music streaming on web, Android and iOS, with an admin console." },
  { slug: "quickcart", line: "Magento 2 store: custom modules, REST API, sales dashboard, 156 tests." },
];

const SKILLS: { label: string; items: string[] }[] = [
  { label: "Frontend", items: ["React", "Next.js", "TypeScript", "JavaScript", "Tailwind CSS", "GSAP"] },
  { label: "Backend", items: ["Node.js", "NestJS", "Express", "Laravel", "PHP", "Python", "FastAPI"] },
  { label: "Databases", items: ["PostgreSQL", "MySQL", "MongoDB", "Redis", "Prisma"] },
  { label: "eCommerce", items: ["Magento 2", "Adobe Experience Manager", "Razorpay"] },
  { label: "Mobile", items: ["React Native", "Flutter"] },
  { label: "Tools", items: ["Git", "Docker", "Vercel", "Figma", "Postman"] },
];

function Heading({ children }: { children: React.ReactNode }) {
  return <h2 className="mb-2.5 border-b border-[#1c3d5a]/25 pb-1 text-[14px] font-bold text-[#1c3d5a]">{children}</h2>;
}

export default function ResumePage() {
  const roles = experience.filter((e) => e.kind === "role");
  const clients = experience.filter((e) => e.kind === "client");

  const contact = [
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
        className="resume-sheet mx-auto flex max-w-[210mm] flex-col bg-white font-sans text-[11.8px] leading-[1.45] text-[#3b4650] md:min-h-[297mm] print:h-[297mm] print:min-h-0 print:w-[210mm] print:max-w-none"
      >
        <header className="bg-[#1c3d5a] px-6 py-8 text-white md:px-[14mm] md:py-[8mm] print:px-[14mm] print:py-[8mm]">
          <h1 className="text-[34px] leading-none font-bold tracking-[-0.02em]">{profile.name}</h1>
          <p className="mt-1.5 text-[15px] text-[#c9dcec]">
            {profile.role} in {profile.location.split(",").slice(0, 2).join(",")}
          </p>
          <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-1 text-[11.5px]">
            {contact.map((c) => (
              <li key={c.text}>
                <a href={c.href} className="hover:underline">
                  {c.text}
                </a>
              </li>
            ))}
          </ul>
        </header>

        <div className="grid flex-1 md:grid-cols-[1fr_60mm] print:grid-cols-[1fr_60mm]">
          <div className="space-y-5 px-6 py-7 md:py-[7mm] md:pr-[8mm] md:pl-[14mm] print:py-[7mm] print:pr-[8mm] print:pl-[14mm]">
            <p className="text-[12.8px] leading-[1.5] text-[#1f2a33]">
              Full-stack developer with {profile.experienceYears} years of experience building web applications and online
              stores. I take products from the database to the final screen, and founded Glide in Bir, a paragliding booking
              platform.
            </p>

            <section>
              <Heading>Experience</Heading>
              <ul className="space-y-3">
                {roles.map((e) => (
                  <li key={e.company} className="break-inside-avoid">
                    <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                      <h3 className="text-[13.5px] font-semibold text-[#1f2a33]">{e.role}</h3>
                      <span className="text-[12px]">{dates(e.date)}</span>
                    </div>
                    {/* the training entry names itself in its role */}
                    {e.company !== "Training & Internship" && <p className="font-medium text-[#1c3d5a]">{e.company}</p>}
                    <ul className="mt-1 list-disc space-y-0.5 pl-4 marker:text-[#8aa4b8]">
                      {(ROLE_POINTS[e.company] ?? [e.description]).map((point) => (
                        <li key={point}>{point}</li>
                      ))}
                    </ul>
                  </li>
                ))}
              </ul>
            </section>

            <section>
              <Heading>Client work</Heading>
              <ul className="space-y-2">
                {clients.map((e) => (
                  <li key={e.company} className="break-inside-avoid">
                    <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                      <h3>
                        <span className="text-[13px] font-semibold text-[#1f2a33]">{e.company}</span>, {e.role}
                      </h3>
                      <span className="text-[12px]">{dates(e.date)}</span>
                    </div>
                    <p>{CLIENT_LINE[e.company] ?? e.description}</p>
                  </li>
                ))}
              </ul>
            </section>

            <section>
              <Heading>Selected projects</Heading>
              <ul className="space-y-2">
                {SELECTED.map(({ slug, line }) => {
                  const p = projects.find((x) => x.slug === slug);
                  if (!p) return null;
                  return (
                    <li key={slug} className="break-inside-avoid">
                      <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                        <h3 className="text-[13px] font-semibold text-[#1f2a33]">{p.title}</h3>
                        {p.link && (
                          <a href={p.link} className="text-[12px] text-[#1c3d5a] hover:underline">
                            {host(p.link)}
                          </a>
                        )}
                      </div>
                      <p>{line}</p>
                    </li>
                  );
                })}
              </ul>
            </section>
          </div>

          <aside className="space-y-5 bg-[#eef3f7] px-6 py-7 md:px-[7mm] md:py-[7mm] print:px-[7mm] print:py-[7mm]">
            <section>
              <Heading>Skills</Heading>
              <dl className="space-y-2.5">
                {SKILLS.map((s) => (
                  <div key={s.label}>
                    <dt className="font-semibold text-[#1f2a33]">{s.label}</dt>
                    <dd>{s.items.join(", ")}</dd>
                  </div>
                ))}
              </dl>
            </section>

            <section>
              <Heading>Education</Heading>
              {profile.education.map((ed) => (
                <div key={ed.title}>
                  <h3 className="font-semibold text-[#1f2a33]">{ed.title}</h3>
                  {ed.school && <p>{ed.school}</p>}
                  {ed.year && <p>{dates(ed.year)}</p>}
                </div>
              ))}
            </section>

            <section>
              <Heading>Languages</Heading>
              <p>English, Hindi</p>
            </section>

            <section>
              <Heading>Availability</Heading>
              <p>{profile.status}</p>
            </section>
          </aside>
        </div>
      </article>
    </main>
  );
}
