"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { gsap, prefersReducedMotion, revealOnScroll, splitReveal } from "@/lib/gsap";

type WorkProject = {
  idx: string;
  title: string;
  img: string;
  mobileImg?: string;
  alt: string;
  tag: string;
  year: string;
  role: string;
  stack: string;
  status: string;
  desc: string;
  chips: string[];
  href?: string;
  live?: string;
  caseStudy?: string;
};

const PROJECTS: WorkProject[] = [
  {
    idx: "01",
    title: "Cloud Infrastructure Automation",
    img: "/art/infra-desktop.png",
    mobileImg: "/art/infra-mobile.png",
    alt: "Diagram of the AWS stack: Route 53 and an ALB in front of ECS Fargate and RDS PostgreSQL, with Terraform, ECR and S3 state around them",
    tag: "Infrastructure as Code",
    year: "2026",
    role: "Design & provision",
    stack: "Terraform · AWS ECS Fargate · GitHub Actions",
    status: "Source on GitHub",
    desc: "A Django and Next.js task app with its AWS stack written in Terraform: VPC, ALB, ECS Fargate, RDS PostgreSQL, ECR, Route 53, Secrets Manager and CloudFront. GitHub Actions applies Terraform through OIDC, pushes the image to ECR and starts a new ECS deployment.",
    chips: ["Terraform", "ECS Fargate", "ALB", "RDS", "ECR", "CloudFront", "GitHub Actions"],
    href: "https://github.com/SenseiSaad/Saas_devops",
  },
  {
    idx: "02",
    title: "Portfolio REST API",
    img: "/art/modular-desktop.png",
    mobileImg: "/art/modular-mobile.png",
    alt: "Diagram of the Django REST Framework endpoints for projects, blogs, JWT login and the admin, with Docker and SQLite",
    tag: "Backend · REST API",
    year: "2026",
    role: "Design & build",
    stack: "Django REST Framework · Docker · SQLite",
    status: "Not connected to this site yet",
    desc: "A Django REST Framework backend for a portfolio: projects and blogs, JWT login and the Django admin. It runs in Docker with SQLite on a volume, and the repo documents Gunicorn and Nginx on EC2. This site does not call it yet.",
    chips: ["Django REST", "JWT", "SQLite", "Docker", "Docker Compose", "Nginx"],
    href: "https://github.com/SenseiSaad/Portfolio-backend",
  },
  {
    idx: "03",
    title: "DocuTrust AI",
    img: "/docutrust.png",
    mobileImg: "/docutrust.png",
    alt: "DocuTrust AI website: a private document workspace with cited answers and permission-aware search",
    tag: "SaaS · AI Platform",
    year: "2026",
    role: "Full-stack product",
    stack: "Next.js · Django REST · PostgreSQL + pgvector · BM25 · Celery",
    status: "Live product",
    desc: "A private document workspace that turns policies, contracts, spreadsheets, and notes into a searchable source of answers. Every answer links to its passage, and each search respects the person’s document permissions.",
    chips: ["Next.js", "Django REST", "pgvector", "BM25", "Celery", "Gemini · Ollama"],
    live: "https://docutrust.saadops.site",
    caseStudy: "/projects/docutrust/",
  },
];
export default function Works() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = root.current!;
    revealOnScroll(el);
    el.querySelectorAll<HTMLElement>("[data-split]").forEach((h) => splitReveal(h));
    if (prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>(".work-screen").forEach((slide) => {
        gsap.fromTo(
          slide.querySelector(".work-screen__bg, .work-screen__art"),
          { scale: 1.12 },
          { scale: 1, ease: "none", scrollTrigger: { trigger: slide.parentElement, start: "top bottom", end: "top top", scrub: 0.8 } }
        );
        gsap.from(slide.querySelector(".work-screen__content")!.children, {
          y: 28, opacity: 0, duration: 0.8, ease: "power3.out", stagger: 0.07,
          scrollTrigger: { trigger: slide.parentElement, start: "top 55%", once: true },
        });
      });
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <section className="works section" id="projects" ref={root}>
      <div className="container">
        <div className="works__head">
          <div>
            <span className="label" style={{ color: "var(--sakura)" }} data-reveal>
              Selected projects
            </span>
            <h2 className="h-sec" style={{ marginTop: 22 }} data-split>
              Three projects,
              <br />
              from 2026.
            </h2>
          </div>
        </div>
      </div>

      <div className="works__stack">
        {PROJECTS.map((w, i) => (
          <div className="work-pin" key={w.idx} style={{ zIndex: i + 1 }}>
            <article className="work-screen">
              {w.mobileImg ? (
                <>
                  <Image
                    className="work-screen__bg work-screen__bg--desktop"
                    src={w.img}
                    alt={w.alt}
                    fill
                    sizes="100vw"
                    priority={i === 0}
                  />
                  {/* mobile: framed card in flow (see .work-screen__art) */}
                  <div className="work-screen__art">
                    <Image
                      src={w.mobileImg}
                      alt={w.alt}
                      width={750}
                      height={520}
                      priority={i === 0}
                    />
                  </div>
                </>
              ) : (
                <Image
                  className="work-screen__bg"
                  src={w.img}
                  alt={w.alt}
                  fill
                  sizes="100vw"
                  priority={i === 0}
                />
              )}
              <div className="work-screen__scrim" aria-hidden />
              <div className="container work-screen__content">
                <span className="work-screen__tag">{w.tag}</span>
                <span className="work-screen__idx" aria-hidden>
                  {w.idx} / 03 · {w.status}
                </span>
                <h3 className="work-screen__title">{w.title}</h3>
                <ul className="work-screen__meta">
                  <li><span className="k">Year</span><span className="v">{w.year}</span></li>
                  <li><span className="k">Role</span><span className="v">{w.role}</span></li>
                  <li><span className="k">Stack</span><span className="v">{w.stack}</span></li>
                </ul>
                <p className="work-screen__desc">{w.desc}</p>
                <div className="work-screen__chips">
                  {w.chips.map((c) => (
                    <span className="chip" key={c}>{c}</span>
                  ))}
                </div>
                <div className="work-screen__links">
                  {w.live && (
                    <a
                      className="work-screen__link"
                      href={w.live}
                      target="_blank"
                      rel="noreferrer"
                    >
                      Live site <span className="arr">↗</span>
                    </a>
                  )}
                  {w.caseStudy && (
                    <Link className="work-screen__link" href={w.caseStudy}>
                      Case study <span className="arr">→</span>
                    </Link>
                  )}
                  {w.href && (
                    <a
                      className="work-screen__link"
                      href={w.href}
                      target="_blank"
                      rel="noreferrer"
                    >
                      GitHub <span className="arr">→</span>
                    </a>
                  )}
                </div>
              </div>
            </article>
          </div>
        ))}
      </div>

      <div className="container">
        <a className="works__all" href="/projects/" data-reveal>
          View all projects <span className="arr">→</span>
        </a>
      </div>
    </section>
  );
}
