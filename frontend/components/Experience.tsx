"use client";

import { useEffect, useRef, useState } from "react";
import type { KeyboardEvent } from "react";
import Image from "next/image";
import { gsap, prefersReducedMotion, revealOnScroll, splitReveal } from "@/lib/gsap";

type Job = {
  id: string;
  label: string;
  org: string;
  title: string;
  place: string;
  period: string;
  /** YYYY-MM */
  start: string;
  /** YYYY-MM, or null while the role is current */
  end: string | null;
  points: string[];
  tech: string[];
  img?: { src: string; alt: string; w: number; h: number };
};

// Newest first. Dates and details follow the resume.
const JOBS: Job[] = [
  {
    id: "flyrank",
    label: "Backend AI Engineer (Intern)",
    org: "FlyRank AI",
    title: "Backend AI Engineer (Intern)",
    place: "FlyRank AI · Remote",
    period: "Aug 2026 to Present",
    start: "2026-08",
    end: null,
    points: [
      "Build and maintain backend services and REST APIs inside a remote team.",
      "Work on backend integration, data flows and AI product engineering.",
      "Support cloud deployments.",
    ],
    tech: ["Python", "Django / DRF", "REST APIs", "Cloud deployments"],
  },
  {
    id: "thinkwell",
    label: "Backend & DevOps Engineer",
    org: "ThinkWell · Freelance",
    title: "Backend & DevOps Engineer (Freelance)",
    place: "ThinkWell, healthcare clinic web platform · Remote, US client",
    period: "Jun 2026 to Aug 2026",
    start: "2026-06",
    end: "2026-08",
    points: [
      "Operated a production Node.js and TypeScript backend on an AWS EC2 Ubuntu instance: Nginx reverse proxy, PM2, Redis, DNS records and SSL/TLS with Certbot.",
      "Diagnosed a recurring build failure as an out-of-memory kill on a server with about 908 MB of RAM, then changed the build so TypeScript compiled reliably.",
      "Traced a startup failure to an entry-path mismatch (dist/index.js vs dist/src/index.js) by reading build output and PM2 logs.",
      "Migrated the server with an EC2 AMI snapshot and sequenced the DNS and certificate changes to keep downtime short.",
      "Wrote down deploy steps, log locations and recovery actions so the client could restart and verify the stack without me.",
    ],
    tech: ["AWS EC2 (Ubuntu)", "Nginx", "PM2", "Redis", "Certbot", "DNS"],
  },
  {
    id: "webgame",
    label: "Web game frontend",
    org: "Unreal Engine build",
    title: "Responsive frontend for a web game",
    place: "Game project · Pakistan",
    period: "Mar 2025",
    start: "2025-03",
    end: "2025-03",
    points: [
      "Built the browser shell for a single-page game shipped as an Unreal Engine build, embedded in an iframe.",
      "The HTML and JavaScript around it handle loading, page layout and front-end animation.",
      "The layout is responsive across desktop, tablet and mobile.",
    ],
    tech: ["HTML5", "CSS", "JavaScript", "Unreal Engine (iframe)"],
  },
  {
    id: "ccc",
    label: "Freelance web developer",
    org: "Celestial Church of Christ",
    title: "Freelance Web Developer",
    place: "Celestial Church of Christ, Miracle Parish · Minnesota, US",
    period: "Jun 2024 to Aug 2024",
    start: "2024-06",
    end: "2024-08",
    points: [
      "Built a responsive website of more than 10 pages for a church in the United States: events, staff directory and dynamic content.",
      "Handled theme optimization, hosting setup and DNS configuration.",
    ],
    tech: ["WordPress", "Responsive design", "Hosting", "DNS"],
    img: {
      src: "/art/work_exp1.png",
      alt: "Mobile screenshot of the Celestial Church of Christ Miracle Parish website",
      w: 233,
      h: 415,
    },
  },
];

const AXIS_FIRST = 2024 * 12 + 4; // May 2024
const MON = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const short = (ym: string) => {
  const [y, m] = ym.split("-").map(Number);
  return `${MON[m - 1]} ${y}`;
};
const monthIndex = (ym: string) => {
  const [y, m] = ym.split("-").map(Number);
  return y * 12 + (m - 1);
};

export default function Experience() {
  const root = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  // Same value on server and first client render, then the real date.
  const [now, setNow] = useState(() => new Date("2026-12-01"));
  useEffect(() => setNow(new Date()), []);

  const axisEnd = now.getFullYear() * 12 + now.getMonth() + 1;
  const span = axisEnd - AXIS_FIRST;
  const pct = (m: number) => ((m - AXIS_FIRST) / span) * 100;
  const years: number[] = [];
  for (let y = 2025; y * 12 < axisEnd; y++) years.push(y);
  const months: { i: number; jan: boolean; year: number }[] = [];
  for (let i = AXIS_FIRST; i < axisEnd; i++) months.push({ i, jan: i % 12 === 0 || i === AXIS_FIRST, year: Math.floor(i / 12) });

  useEffect(() => {
    const el = root.current!;
    revealOnScroll(el);
    el.querySelectorAll<HTMLElement>("[data-split]").forEach((h) => splitReveal(h));
    if (prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      // bars draw in one after another, then the axis ticks fade up
      gsap.fromTo(
        ".xt__bar",
        { scaleX: 0 },
        {
          scaleX: 1, duration: 1.1, ease: "power4.out", stagger: 0.14,
          scrollTrigger: { trigger: ".xt", start: "top 78%", once: true },
        }
      );
      gsap.fromTo(
        ".xt__who",
        { opacity: 0, x: -14 },
        {
          opacity: 1, x: 0, duration: 0.7, ease: "power3.out", stagger: 0.1,
          scrollTrigger: { trigger: ".xt", start: "top 78%", once: true },
        }
      );
    }, el);
    return () => ctx.revert();
  }, []);

  const onKey = (e: KeyboardEvent<HTMLDivElement>) => {
    const d = e.key === "ArrowDown" || e.key === "ArrowRight" ? 1 : e.key === "ArrowUp" || e.key === "ArrowLeft" ? -1 : 0;
    if (!d) return;
    e.preventDefault();
    const next = (active + d + JOBS.length) % JOBS.length;
    setActive(next);
    root.current?.querySelectorAll<HTMLButtonElement>(".xt__row")[next]?.focus();
  };

  const job = JOBS[active];

  return (
    <section className="exp section" id="experience" ref={root}>
      <div className="container">
        <span className="label" data-reveal>
          Experience
        </span>
        <h2 className="h-sec" style={{ marginTop: 22 }} data-split>
          Where I&rsquo;ve worked.
        </h2>
        <p className="note" data-reveal style={{ marginTop: 14 }}>
          Each bar sits at the real dates of the role. Pick one for the details.
        </p>

        <div className="xt" data-reveal>
          <div className="xt__axis" aria-hidden>
            <span />
            <div className="xt__axis-track">
              {months.filter((m) => m.jan).map((m) => (
                <span key={`y${m.i}`} className="xt__y" style={{ left: `${pct(m.i)}%` }}>{m.year}</span>
              ))}
              {months.map((m) => (
                <span key={m.i} className={`xt__m${m.jan ? " is-jan" : ""}`} style={{ left: `${pct(m.i)}%`, width: `${100 / span}%` }}>
                  {MON[m.i % 12]}
                </span>
              ))}
            </div>
          </div>
          <div className="xt__rows" role="tablist" aria-label="Work history" onKeyDown={onKey}>
            {JOBS.map((j, i) => {
              const s = monthIndex(j.start);
              const e = j.end ? monthIndex(j.end) + 1 : axisEnd;
              return (
                <button
                  key={j.id}
                  role="tab"
                  type="button"
                  id={`xt-tab-${j.id}`}
                  aria-selected={i === active}
                  aria-controls="xt-panel"
                  tabIndex={i === active ? 0 : -1}
                  className={`xt__row${i === active ? " is-active" : ""}`}
                  onClick={() => setActive(i)}
                >
                  <span className="xt__who">
                    <b>{j.label}</b>
                    <i>{j.org}</i>
                  </span>
                  <span className="xt__track">
                    {years.map((y) => (
                      <span key={y} className="xt__tick" style={{ left: `${pct(y * 12)}%` }} />
                    ))}
                    <span className="xt__bar" style={{ left: `${pct(s)}%`, width: `${((e - s) / span) * 100}%` }}>
                      {!j.end && <span className="xt__now" aria-hidden />}
                    </span>
                    <span
                      className={`xt__date${pct(s) > 55 ? " is-left" : ""}`}
                      style={pct(s) > 55 ? { right: `${100 - pct(s)}%` } : { left: `${pct(e)}%` }}
                    >
                      {j.end && j.start !== j.end ? `${short(j.start)} to ${short(j.end)}` : j.end ? short(j.start) : `${short(j.start)} to now`}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>

          <div className="xt__panel" id="xt-panel" role="tabpanel" aria-labelledby={`xt-tab-${job.id}`} key={job.id}>
            <div className="xt__main">
              <span className="xt__time">{job.period}</span>
              <h3 className="xt__title">{job.title}</h3>
              <p className="xt__place">{job.place}</p>
              <ul className="xt__points">
                {job.points.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            </div>
            <aside className="xt__side">
              <ul className="extl__detail-tech" aria-label="Tools used">
                {job.tech.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
              {job.img && (
                <Image className="xt__img" src={job.img.src} alt={job.img.alt} width={job.img.w} height={job.img.h} />
              )}
            </aside>
          </div>
        </div>
      </div>
    </section>
  );
}
