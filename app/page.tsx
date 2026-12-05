import type { ReactNode } from "react";
import {
  ArrowRightIcon,
  ArrowUpRightIcon,
  EmailIcon,
  GithubIcon,
  SparkIcon,
} from "@/components/icons";
import { MobileNav } from "@/components/mobile-nav";
import { PortfolioVisual } from "@/components/project-visual";
import { navigation, stackGroups } from "@/lib/content";
import { site } from "@/lib/site";

function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <p className="font-mono text-[10px] font-medium tracking-[0.18em] text-moss uppercase">
      {children}
    </p>
  );
}

const additionalLearning = [
  {
    label: "Frontend Development",
    description: "Building responsive and interactive user interfaces.",
    items: [
      "HTML",
      "CSS",
      "Bootstrap",
      "JavaScript",
      "ES6",
      "OOP",
      "DOM",
      "TypeScript",
      "Vite",
    ],
  },
  {
    label: "React Ecosystem",
    description: "Building component-based applications with React.",
    items: ["React", "React Router", "React Query", "React Hook Form", "MUI"],
  },
  {
    label: "Backend Development",
    description: "Working with APIs, databases, and authentication.",
    items: [
      "Node.js",
      "Express",
      "Prisma ORM",
      "SQLite",
      "PostgreSQL",
      "REST API",
      "JWT Authentication",
    ],
  },
  {
    label: "Mobile Development",
    description: "Creating cross-platform mobile applications.",
    items: ["React Native", "Expo", "Expo Router"],
  },
  {
    label: "Modern Web Development",
    description: "Exploring modern full-stack web development.",
    items: [
      "Next.js",
      "App Router",
      "shadcn/ui",
      "Tailwind CSS",
      "Server Actions",
      "Route Handlers",
    ],
  },
];

export default function Home() {
  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>

      <header className="sticky top-0 z-50 border-b border-paper/10 bg-forest/95 text-paper backdrop-blur-md">
        <div className="mx-auto flex h-19 max-w-295 items-center justify-between px-5 sm:px-8 lg:px-10">
          <a
            href="#top"
            className="group flex items-center gap-3"
            aria-label={`${site.shortName}, back to top`}
          >
            <span className="grid size-9 place-items-center rounded-full bg-accent font-mono text-[11px] font-semibold tracking-[-0.02em] text-ink transition-transform duration-300 group-hover:rotate-6">
              {site.initials}
            </span>
            <span className="flex flex-col leading-none">
              <span className="text-[13px] font-medium tracking-[-0.01em]">
                {site.shortName}
              </span>
              <span className="mt-1 font-mono text-[8px] tracking-[0.12em] text-paper/60 uppercase">
                {site.role}
              </span>
            </span>
          </a>

          <nav
            aria-label="Main navigation"
            className="hidden items-center gap-7 md:flex"
          >
            {navigation.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-[13px] text-paper/65 transition-colors hover:text-paper"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={site.github}
              target="_blank"
              rel="noreferrer"
              className="group hidden items-center gap-2 rounded-full border border-paper/15 px-4 py-2.5 text-[12px] font-medium transition-colors hover:border-paper/35 hover:bg-paper/6 sm:inline-flex"
            >
              <GithubIcon className="size-3.5 text-paper/65" />
              GitHub
              <ArrowUpRightIcon className="size-3.5 text-paper/45 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>

            <MobileNav />
          </div>
        </div>
      </header>

      <main id="main" className="flex-1">
        {/* Hero */}
        <section
          id="top"
          className="relative isolate overflow-hidden bg-forest text-paper"
        >
          <div
            aria-hidden="true"
            className="hero-grid absolute inset-0 opacity-80"
          />
          <div
            aria-hidden="true"
            className="absolute -top-72 -right-48 size-144 rounded-full bg-accent/[0.07] blur-3xl"
          />
          <div className="relative mx-auto max-w-295 px-5 pt-16 pb-14 sm:px-8 sm:pt-20 sm:pb-16 lg:px-10 lg:pt-24 lg:pb-20">
            <div className="grid items-center gap-16 lg:grid-cols-[1.08fr_0.92fr] lg:gap-10">
              <div className="animate-rise">
                <div className="flex items-center gap-3">
                  <span className="status-dot size-1.5 rounded-full bg-accent" />
                  <p className="font-mono text-[10px] tracking-[0.17em] text-paper/60 uppercase">
                    Full-stack developer · JavaScript & React
                  </p>
                </div>

                <h1 className="mt-7 max-w-180 text-[clamp(3.15rem,7.2vw,6.3rem)] leading-[0.91] font-medium tracking-[-0.068em]">
                  I build web
                  <br />
                  products that
                  <br />
                  <span className="text-accent">feel simple.</span>
                </h1>

                <p className="mt-8 max-w-125 text-[15px] leading-7 text-paper/62 sm:text-base sm:leading-8">
                  From the interface to the database, I turn ideas into clear,
                  dependable digital experiences. I work across React, Next.js,
                  and Node to build products that are useful and easy to use.
                </p>

                <div className="mt-9 flex flex-wrap items-center gap-3">
                  <a
                    href="#work"
                    className="group inline-flex items-center gap-3 rounded-full bg-accent px-5 py-3.5 text-sm font-medium text-ink transition-colors hover:bg-paper"
                  >
                    Explore my work
                    <ArrowRightIcon className="size-4 transition-transform duration-200 group-hover:translate-x-1" />
                  </a>
                  <a
                    href={`mailto:${site.email}`}
                    className="inline-flex items-center gap-2.5 rounded-full bg-paper px-5 py-3 text-sm font-medium text-ink transition-colors hover:bg-accent"
                  >
                    <EmailIcon className="size-4" />
                    Email me
                  </a>
                </div>

                <div className="mt-12 flex items-center gap-3 border-t border-paper/10 pt-5 text-[11px] text-paper/60">
                  <span className="font-mono tracking-[0.12em] uppercase">
                    Currently
                  </span>
                  <span className="h-px w-6 bg-paper/20" />
                  <span>Building across the interface, APIs, and data</span>
                </div>
              </div>

              <div className="animate-rise-late relative mx-auto aspect-square w-full max-w-118.75 lg:mr-0">
                <div aria-hidden="true" className="orbit-ring orbit-ring-one" />
                <div aria-hidden="true" className="orbit-ring orbit-ring-two" />
                <div
                  aria-hidden="true"
                  className="absolute inset-[27%] rounded-full border border-paper/10 bg-paper/[0.035] shadow-[inset_0_0_60px_rgba(215,240,108,0.035)]"
                />

                <div className="absolute top-1/2 left-1/2 flex size-[27%] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-paper/15 bg-forest/80 backdrop-blur-sm">
                  <div className="text-center">
                    <p className="text-[clamp(2.2rem,5vw,3.8rem)] leading-none font-medium tracking-[-0.075em]">
                      {site.initials}
                    </p>
                    <p className="mt-2 font-mono text-[8px] tracking-[0.2em] text-paper/55 uppercase">
                      Developer
                    </p>
                  </div>
                </div>

                <div className="animate-float absolute top-[9%] left-[2%] flex items-center gap-2.5 rounded-full border border-paper/12 bg-forest/90 py-2 pr-4 pl-2.5 shadow-lg backdrop-blur-sm sm:left-[5%]">
                  <span className="grid size-6 place-items-center rounded-full bg-paper/10">
                    <SparkIcon className="size-3 text-accent" />
                  </span>
                  <span className="text-[10px] font-medium">
                    React + Next.js
                  </span>
                </div>

                <div className="animate-float absolute top-[25%] right-[-2%] rounded-full border border-accent/20 bg-accent px-4 py-2.5 text-[10px] font-medium text-ink shadow-[0_10px_35px_rgba(215,240,108,0.15)] [animation-delay:-2.2s] sm:right-[1%]">
                  TypeScript
                </div>

                <div className="animate-float absolute bottom-[22%] left-[-3%] rounded-full border border-paper/12 bg-forest/90 px-4 py-2.5 text-[10px] font-medium shadow-lg backdrop-blur-sm [animation-delay:-4s] sm:left-[1%]">
                  Node.js + APIs
                </div>

                <div className="absolute right-[3%] bottom-[8%] flex items-center gap-2 text-[9px] tracking-[0.08em] text-paper/55 uppercase">
                  <span className="h-px w-5 bg-paper/20" />
                  Built with care
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Selected Work */}
        <section id="work" className="scroll-mt-20 py-24 sm:py-28 lg:py-32">
          <div className="mx-auto max-w-295 px-5 sm:px-8 lg:px-10">
            <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
              <div>
                <Eyebrow>01 / Selected work</Eyebrow>
                <h2 className="mt-4 text-[clamp(2.3rem,5vw,4rem)] leading-[0.98] font-medium tracking-[-0.055em]">
                  Built with purpose.
                </h2>
              </div>
              <p className="max-w-87.5 text-sm leading-6 text-moss">
                A look at what I&apos;ve built and how I think about digital
                products.
              </p>
            </div>

            <div className="mt-12 space-y-6">
              {/* Social Web App Project */}
              <article className="group grid overflow-hidden rounded-[26px] border border-ink/12 bg-white/45 lg:grid-cols-[1.08fr_0.92fr]">
                <div className="order-2 flex items-center justify-center overflow-hidden bg-forest/5 p-4 sm:p-6 lg:order-1">
                  <img
                    src="/social-web-app.png"
                    alt="Social Web App preview"
                    className="w-full rounded-2xl border border-ink/10 object-cover shadow-sm transition-transform duration-300 group-hover:scale-[1.02]"
                    loading="lazy"
                  />
                </div>

                <div className="order-1 flex flex-col p-6 sm:p-8 lg:order-2 lg:justify-center lg:p-10">
                  <div className="flex items-center justify-between gap-4">
                    <p className="font-mono text-[10px] tracking-[0.13em] text-moss uppercase">
                      Full-stack web application / 2026
                    </p>
                    <span className="flex items-center gap-1.5 rounded-full border border-ink/10 bg-paper px-2.5 py-1 font-mono text-[8px] tracking-widest text-moss uppercase">
                      <span className="size-1.5 rounded-full bg-accent-strong" />
                      Live
                    </span>
                  </div>

                  <h3 className="mt-4 text-2xl font-medium tracking-[-0.035em]">
                    Social Web App
                  </h3>

                  <p className="mt-3 max-w-130 text-sm leading-6 text-moss">
                    A full-stack social media application where users can
                    register, log in, create posts, like and comment on posts.
                    Built with a REST API, JWT authentication, and authorization
                    to protect user data and actions.
                  </p>

                  <ul
                    aria-label="Technologies used"
                    className="mt-6 flex flex-wrap gap-1.5"
                  >
                    {[
                      "React",
                      "Vite",
                      "TypeScript",
                      "Node.js",
                      "Express",
                      "Prisma",
                      "PostgreSQL",
                    ].map((item) => (
                      <li
                        key={item}
                        className="rounded-full border border-ink/10 px-2.5 py-1 text-[10px] text-moss"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-ink/10 pt-6">
                    <a
                      href="https://social-web-app-qdws.vercel.app/"
                      target="_blank"
                      rel="noreferrer"
                      className="group/btn inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-xs font-medium text-paper transition-colors hover:bg-forest"
                    >
                      Live Demo
                      <ArrowUpRightIcon className="size-3.5 transition-transform group-hover/btn:-translate-y-0.5 group-hover/btn:translate-x-0.5" />
                    </a>

                    <a
                      href="https://github.com/kyawzin0-7-1/Social-Web-App"
                      target="_blank"
                      rel="noreferrer"
                      className="group/btn inline-flex items-center gap-2 rounded-full border border-ink/15 bg-paper px-5 py-2.5 text-xs font-medium text-ink transition-colors hover:border-ink/35 hover:bg-accent"
                    >
                      <GithubIcon className="size-3.5" />
                      Code
                    </a>
                  </div>
                </div>
              </article>

              {/* Movie Review Project */}
              <article className="group grid overflow-hidden rounded-[26px] border border-ink/12 bg-white/45 lg:grid-cols-[1.08fr_0.92fr]">
                <div className="order-2 flex items-center justify-center overflow-hidden bg-forest/5 p-4 sm:p-6 lg:order-1">
                  <img
                    src="/movie-review.png"
                    alt="Movie Review Web Application preview"
                    className="w-full rounded-2xl border border-ink/10 object-cover shadow-sm transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                </div>

                <div className="order-1 flex flex-col p-6 sm:p-8 lg:order-2 lg:justify-center lg:p-10">
                  <div className="flex items-center justify-between gap-4">
                    <p className="font-mono text-[10px] tracking-[0.13em] text-moss uppercase">
                      Web application / 2026
                    </p>
                    <span className="flex items-center gap-1.5 rounded-full border border-ink/10 bg-paper px-2.5 py-1 font-mono text-[8px] tracking-widest text-moss uppercase">
                      <span className="size-1.5 rounded-full bg-accent-strong" />
                      Live
                    </span>
                  </div>

                  <h3 className="mt-4 text-2xl font-medium tracking-[-0.035em]">
                    Movie Review App
                  </h3>

                  <p className="mt-3 max-w-130 text-sm leading-6 text-moss">
                    A movie discovery and review web application powered by the
                    TMDB API, featuring dynamic genre filtering, real-time
                    search, detailed movie pages, and actor profiles.
                  </p>

                  <ul
                    aria-label="Technologies used"
                    className="mt-6 flex flex-wrap gap-1.5"
                  >
                    {["Next.js", "TypeScript", "Tailwind CSS", "TMDB API"].map(
                      (item) => (
                        <li
                          key={item}
                          className="rounded-full border border-ink/10 px-2.5 py-1 text-[10px] text-moss"
                        >
                          {item}
                        </li>
                      ),
                    )}
                  </ul>

                  <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-ink/10 pt-6">
                    <a
                      href="https://movie-review-sepia-three.vercel.app/"
                      target="_blank"
                      rel="noreferrer"
                      className="group/btn inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-xs font-medium text-paper transition-colors hover:bg-forest"
                    >
                      Live Demo
                      <ArrowUpRightIcon className="size-3.5 transition-transform group-hover/btn:-translate-y-0.5 group-hover/btn:translate-x-0.5" />
                    </a>

                    <a
                      href="https://github.com/kyawzin0-7-1/Movie-Review"
                      target="_blank"
                      rel="noreferrer"
                      className="group/btn inline-flex items-center gap-2 rounded-full border border-ink/15 bg-paper px-5 py-2.5 text-xs font-medium text-ink transition-colors hover:border-ink/35 hover:bg-accent"
                    >
                      <GithubIcon className="size-3.5" />
                      Code
                    </a>
                  </div>
                </div>
              </article>

              {/* Portfolio Project */}
              <article className="group grid overflow-hidden rounded-[26px] border border-ink/12 bg-white/45 lg:grid-cols-[1.08fr_0.92fr]">
                <div className="order-2 lg:order-1">
                  <PortfolioVisual />
                </div>
                <div className="order-1 flex flex-col p-6 sm:p-8 lg:order-2 lg:justify-center lg:p-10">
                  <div className="flex items-center justify-between gap-4">
                    <p className="font-mono text-[10px] tracking-[0.13em] text-moss uppercase">
                      Personal website / 2026
                    </p>
                    <span className="flex items-center gap-1.5 rounded-full border border-ink/10 bg-paper px-2.5 py-1 font-mono text-[8px] tracking-widest text-moss uppercase">
                      <span className="size-1.5 rounded-full bg-accent-strong" />
                      Live
                    </span>
                  </div>
                  <h3 className="mt-4 text-2xl font-medium tracking-[-0.035em]">
                    A portfolio built to grow.
                  </h3>
                  <p className="mt-3 max-w-130 text-sm leading-6 text-moss">
                    A responsive home for my work, designed around clear
                    hierarchy, fast pages, and content that is easy to update as
                    new projects ship.
                  </p>
                  <div className="mt-8 flex flex-wrap items-center justify-between gap-5 border-t border-ink/10 pt-6">
                    <ul
                      aria-label="Technologies used"
                      className="flex flex-wrap gap-1.5"
                    >
                      {["Next.js", "TypeScript", "Tailwind CSS"].map((item) => (
                        <li
                          key={item}
                          className="rounded-full border border-ink/10 px-2.5 py-1 text-[10px] text-moss"
                        >
                          {item}
                        </li>
                      ))}
                    </ul>
                    <a
                      href={site.github}
                      target="_blank"
                      rel="noreferrer"
                      className="group/link inline-flex items-center gap-2 text-xs font-medium transition-colors hover:text-moss"
                    >
                      More on GitHub
                      <ArrowUpRightIcon className="size-3.5 transition-transform group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5" />
                    </a>
                  </div>
                </div>
              </article>
            </div>

            <div className="mt-5 flex flex-col justify-between gap-4 rounded-2xl border border-dashed border-ink/15 px-5 py-4 sm:flex-row sm:items-center">
              <p className="text-xs leading-5 text-moss">
                More case studies are on the way. GitHub is the best place to
                follow along in the meantime.
              </p>
              <a
                href={site.github}
                target="_blank"
                rel="noreferrer"
                className="group inline-flex shrink-0 items-center gap-2 text-xs font-medium"
              >
                {site.githubHandle}
                <ArrowUpRightIcon className="size-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
            </div>
          </div>
        </section>

        {/* About */}
        <section
          id="about"
          className="scroll-mt-20 border-y border-ink/10 bg-paper-deep/55 py-24 sm:py-28 lg:py-32"
        >
          <div className="mx-auto max-w-295 px-5 sm:px-8 lg:px-10">
            <div className="grid gap-12 lg:grid-cols-[0.78fr_1.22fr] lg:gap-20">
              <div>
                <Eyebrow>02 / About</Eyebrow>
                <h2 className="mt-4 max-w-97.5 text-[clamp(2.3rem,4.6vw,3.8rem)] leading-[0.98] font-medium tracking-[-0.055em]">
                  Good software should feel easy.
                </h2>

                <div className="mt-10 flex max-w-82.5 items-center gap-4 rounded-2xl border border-ink/12 bg-paper/65 p-4">
                  <span className="grid size-14 shrink-0 place-items-center rounded-xl bg-ink text-lg font-medium tracking-[-0.04em] text-paper">
                    {site.initials}
                  </span>
                  <div className="min-w-0">
                    <p className="text-sm font-medium">{site.name}</p>
                    <p className="mt-1 text-xs text-moss">{site.role}</p>
                    <a
                      href={`mailto:${site.email}`}
                      className="mt-2 inline-flex items-center gap-1 font-mono text-[10px] text-moss hover:text-ink"
                    >
                      Email
                      <ArrowUpRightIcon className="size-3" />
                    </a>
                  </div>
                </div>
              </div>

              <div className="space-y-6 text-[15px] leading-7 text-moss sm:text-base sm:leading-8">
                <p className="text-[clamp(1.25rem,2.1vw,1.65rem)] leading-[1.45] tracking-tight text-ink">
                  I enjoy the whole path of a product: understanding the
                  problem, shaping the interface, and making the pieces work
                  together.
                </p>
                <p>
                  Most of my work lives in the JavaScript ecosystem. React and
                  Next.js help me build interfaces that stay understandable as
                  they grow. Node, Express, Prisma, and PostgreSQL give those
                  interfaces a solid foundation, with JWT authentication and
                  authorization handling access to protected data. React Native
                  and Expo are there when the experience needs to leave the
                  browser.
                </p>
              </div>
            </div>

            <div className="mt-20 border-t border-ink/15 pt-10 sm:mt-24">
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                <div>
                  <Eyebrow>The toolkit</Eyebrow>
                  <h3 className="mt-3 text-2xl font-medium tracking-[-0.035em]">
                    Tools I use to ship.
                  </h3>
                </div>
                <p className="max-w-82.5 text-xs leading-5 text-moss">
                  A practical stack for building across the web, APIs, and
                  mobile.
                </p>
              </div>

              <div className="mt-8 grid gap-4 md:grid-cols-3">
                {stackGroups.map((group) => (
                  <div
                    key={group.label}
                    className="rounded-2xl border border-ink/12 bg-paper/70 p-5"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <h4 className="text-sm font-medium">{group.label}</h4>
                        <p className="mt-1.5 text-[11px] leading-5 text-moss">
                          {group.description}
                        </p>
                      </div>
                      <span className="mt-1 size-2 shrink-0 rounded-full bg-accent-strong" />
                    </div>
                    <ul className="mt-5 flex flex-wrap gap-1.5">
                      {group.items.map((item) => (
                        <li
                          key={item}
                          className="rounded-full border border-ink/10 bg-paper px-2.5 py-1 text-[10px] text-moss"
                        >
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Certifications */}
        <section
          id="certifications"
          className="scroll-mt-20 py-24 sm:py-28 lg:py-32"
        >
          <div className="mx-auto max-w-295 px-5 sm:px-8 lg:px-10">
            <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
              <div>
                <Eyebrow>03 / Certifications</Eyebrow>
                <h2 className="mt-4 text-[clamp(2.3rem,5vw,4rem)] leading-[0.98] font-medium tracking-[-0.055em]">
                  Learning with purpose.
                </h2>
              </div>
              <p className="max-w-87.5 text-sm leading-6 text-moss">
                Courses and certifications that helped build my foundation in
                web development.
              </p>
            </div>

            <div className="mt-12 grid gap-6 lg:grid-cols-2">
              {/* Basic Course Certificate */}
              <article className="group overflow-hidden rounded-[26px] border border-ink/12 bg-white/45">
                <a
                  href="https://fairwayweb.com/profile/certificate/2833"
                  target="_blank"
                  rel="noreferrer"
                  className="block overflow-hidden bg-paper-deep/50 p-4 sm:p-6"
                  aria-label="View Basic Course Certificate"
                >
                  <img
                    src="/basic_course_certificate.png"
                    alt="Basic Course Certificate"
                    className="w-full rounded-xl border border-ink/10 object-contain shadow-sm transition-transform duration-300 group-hover:scale-[1.02]"
                    loading="lazy"
                  />
                </a>

                <div className="p-6 sm:p-8">
                  <p className="font-mono text-[10px] tracking-[0.13em] text-moss uppercase">
                    Fairway Web / Basic Course
                  </p>
                  <h3 className="mt-3 text-2xl font-medium tracking-[-0.035em]">
                    Basic Course
                  </h3>
                  <p className="mt-3 text-sm leading-6 text-moss">
                    A foundation in programming, web development, databases, and
                    building web applications.
                  </p>

                  <ul className="mt-5 flex flex-wrap gap-1.5">
                    {[
                      "Python",
                      "HTML",
                      "CSS",
                      "JavaScript",
                      "Bootstrap",
                      "SQL",
                      "Flask",
                      "CLI",
                    ].map((item) => (
                      <li
                        key={item}
                        className="rounded-full border border-ink/10 px-2.5 py-1 text-[10px] text-moss"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>

                  <a
                    href="https://fairwayweb.com/profile/certificate/2833"
                    target="_blank"
                    rel="noreferrer"
                    className="group/link mt-7 inline-flex items-center gap-2 border-t border-ink/10 pt-5 text-xs font-medium transition-colors hover:text-moss"
                  >
                    View Certificate
                    <ArrowUpRightIcon className="size-3.5 transition-transform group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5" />
                  </a>
                </div>
              </article>

              {/* Professional Course Certificate */}
              <article className="group overflow-hidden rounded-[26px] border border-ink/12 bg-white/45">
                <a
                  href="https://fairwayweb.com/profile/certificate/2831"
                  target="_blank"
                  rel="noreferrer"
                  className="block overflow-hidden bg-paper-deep/50 p-4 sm:p-6"
                  aria-label="View Professional Course Certificate"
                >
                  <img
                    src="/professional_course_certificate.png"
                    alt="Professional Course Certificate"
                    className="w-full rounded-xl border border-ink/10 object-contain shadow-sm transition-transform duration-300 group-hover:scale-[1.02]"
                    loading="lazy"
                  />
                </a>

                <div className="p-6 sm:p-8">
                  <p className="font-mono text-[10px] tracking-[0.13em] text-moss uppercase">
                    Fairway Web / Professional Course
                  </p>
                  <h3 className="mt-3 text-2xl font-medium tracking-[-0.035em]">
                    Professional Course
                  </h3>
                  <p className="mt-3 text-sm leading-6 text-moss">
                    Advanced web development topics covering frontend
                    technologies, React, backend programming, databases, and
                    Laravel.
                  </p>

                  <ul className="mt-5 flex flex-wrap gap-1.5">
                    {[
                      "HTML & CSS",
                      "Bootstrap",
                      "JavaScript",
                      "ES6",
                      "OOP",
                      "Node.js",
                      "TypeScript",
                      "React",
                      "React Query",
                      "MUI",
                      "PHP",
                      "MySQL",
                      "Laravel",
                    ].map((item) => (
                      <li
                        key={item}
                        className="rounded-full border border-ink/10 px-2.5 py-1 text-[10px] text-moss"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>

                  <a
                    href="https://fairwayweb.com/profile/certificate/2831"
                    target="_blank"
                    rel="noreferrer"
                    className="group/link mt-7 inline-flex items-center gap-2 border-t border-ink/10 pt-5 text-xs font-medium transition-colors hover:text-moss"
                  >
                    View Certificate
                    <ArrowUpRightIcon className="size-3.5 transition-transform group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5" />
                  </a>
                </div>
              </article>
            </div>

            {/* Additional Learning */}
            <div className="mt-24 border-t border-ink/15 pt-10 sm:mt-28">
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                <div>
                  <Eyebrow>Beyond certifications</Eyebrow>
                  <h3 className="mt-3 text-2xl font-medium tracking-[-0.035em] sm:text-3xl">
                    Additional learning.
                  </h3>
                </div>
                <p className="max-w-87.5 text-xs leading-5 text-moss">
                  Other technologies and frameworks I have studied and practiced
                  through hands-on learning and projects.
                </p>
              </div>

              <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {additionalLearning.map((group) => (
                  <article
                    key={group.label}
                    className="rounded-2xl border border-ink/12 bg-white/45 p-5"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <h4 className="text-sm font-medium">{group.label}</h4>
                        <p className="mt-2 text-[11px] leading-5 text-moss">
                          {group.description}
                        </p>
                      </div>
                      <span className="mt-1 size-2 shrink-0 rounded-full bg-accent-strong" />
                    </div>

                    <ul className="mt-5 flex flex-wrap gap-1.5">
                      {group.items.map((item) => (
                        <li
                          key={item}
                          className="rounded-full border border-ink/10 bg-paper px-2.5 py-1 text-[10px] text-moss"
                        >
                          {item}
                        </li>
                      ))}
                    </ul>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Contact */}
        <section
          id="contact"
          className="relative scroll-mt-20 overflow-hidden py-24 sm:py-28 lg:py-32"
        >
          <div
            aria-hidden="true"
            className="absolute -top-28 -right-32 size-80 rounded-full border border-ink/10"
          />
          <div
            aria-hidden="true"
            className="absolute -top-20 -right-16 size-56 rounded-full bg-accent/55"
          />

          <div className="relative mx-auto max-w-295 px-5 sm:px-8 lg:px-10">
            <div className="grid gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:items-end lg:gap-20">
              <div>
                <Eyebrow>04 / Contact</Eyebrow>
                <h2 className="mt-4 max-w-180 text-[clamp(2.7rem,6vw,5.4rem)] leading-[0.93] font-medium tracking-[-0.062em]">
                  Let&apos;s make something useful.
                </h2>
                <p className="mt-7 max-w-130 text-sm leading-7 text-moss sm:text-base sm:leading-8">
                  I&apos;m open to conversations about web products and
                  full-stack work. If you have something in mind, I&apos;d be
                  glad to hear it.
                </p>
              </div>

              <div className="rounded-[26px] border border-ink/12 bg-white/40 p-6 sm:p-7">
                <p className="font-mono text-[9px] tracking-[0.14em] text-moss uppercase">
                  The quickest way to reach me
                </p>
                <a
                  href={`mailto:${site.email}`}
                  className="mt-5 flex items-center gap-3 rounded-xl p-1 -m-1 transition-colors hover:bg-paper/65"
                >
                  <span className="grid size-11 place-items-center rounded-full bg-ink text-paper">
                    <EmailIcon className="size-5" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-sm font-medium">Email</p>
                    <p className="mt-0.5 truncate font-mono text-[10px] text-moss">
                      {site.email}
                    </p>
                  </div>
                </a>
                <a
                  href={`mailto:${site.email}`}
                  className="group mt-6 flex items-center justify-between rounded-xl bg-ink px-4 py-3.5 text-sm font-medium text-paper transition-colors hover:bg-forest"
                >
                  Send me an email
                  <ArrowUpRightIcon className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </a>
                <div className="mt-5 flex items-center justify-between gap-4 border-t border-ink/10 pt-4">
                  <span className="flex items-center gap-2 text-[10px] leading-5 text-moss">
                    <span className="size-1.5 rounded-full bg-accent-strong" />
                    Open to new collaborations
                  </span>
                  <a
                    href={site.github}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex shrink-0 items-center gap-1.5 text-[10px] font-medium transition-colors hover:text-ink"
                  >
                    <GithubIcon className="size-3.5" />
                    GitHub
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-ink/10">
        <div className="mx-auto flex max-w-295 flex-col gap-5 px-5 py-7 text-[11px] text-moss sm:flex-row sm:items-center sm:justify-between sm:px-8 lg:px-10">
          <div className="flex items-center gap-3">
            <span className="grid size-7 place-items-center rounded-full bg-ink font-mono text-[8px] font-medium text-paper">
              {site.initials}
            </span>
            <span>© 2026 {site.name}. Built with care.</span>
          </div>
          <div className="flex items-center gap-5">
            <a
              href={`mailto:${site.email}`}
              className="hidden items-center gap-1.5 transition-colors hover:text-ink sm:flex"
            >
              <EmailIcon className="size-3.5" />
              Email
            </a>
            <a href="#top" className="transition-colors hover:text-ink">
              Back to top ↑
            </a>
            <a
              href={site.github}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-1.5 transition-colors hover:text-ink"
            >
              <GithubIcon className="size-3.5" />
              GitHub
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}
