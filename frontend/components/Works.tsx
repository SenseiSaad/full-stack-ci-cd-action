"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { revealOnScroll, splitReveal } from "@/lib/gsap";

const PROJECTS = [
  {
    idx: "01",
    title: "Cloud Infrastructure Automation",
    img: "/art/infra-desktop.png",
    mobileImg: "/art/infra-mobile.png",
    alt: "Diagram of the AWS stack: Route 53, EC2, RDS PostgreSQL, with Terraform, ECR and S3 around them",
    tag: "Infrastructure as Code",
    year: "2026",
    role: "Design & provision",
    stack: "Terraform · AWS · GitHub Actions",
    desc: "Provisioned a complete, reproducible AWS infrastructure stack using Terraform: EC2, RDS PostgreSQL, ECR, Route 53 and security groups. Automated GitHub Actions CI/CD pipelines build container images, push them to Amazon ECR and deploy updates to EC2 on every code push using secure IAM roles.",
    chips: ["Terraform", "EC2", "RDS", "ECR", "Route 53"],
    href: "https://github.com/SenseiSaad/Saas_devops",
  },
  {
    idx: "02",
    title: "Modular REST API Backend",
    img: "/art/modular-desktop.png",
    mobileImg: "/art/modular-mobile.png",
    alt: "Diagram of the Django REST Framework API modules and Docker Compose services",
    tag: "Backend · REST API",
    year: "2026",
    role: "Design & build",
    stack: "Django REST Framework · Docker · PostgreSQL",
    desc: "Designed and developed a modular DRF API managing projects, work experience, logs and contact submissions to back this portfolio site. Fully containerized with Docker and Docker Compose to guarantee parity between local development and production environments.",
    chips: ["Django DRF", "PostgreSQL", "Docker", "Docker Compose"],
    href: "https://github.com/SenseiSaad/Portfolio-backend",
  },
  {
    idx: "03",
    title: "Deskwise",
    img: "/art/openvault-desktop.png",
    mobileImg: "/art/openvault-mobile.png",
    alt: "Deskwise web app shown in a browser window: private multi-tenant AI knowledge base with permission-aware RAG chat",
    tag: "SaaS · AI Platform",
    year: "2026",
    role: "Solo full-stack engineer",
    stack: "Next.js 16 · Django 5 / DRF · PostgreSQL + pgvector · Redis · Celery · AWS ECS · Terraform",
    desc: "Private, multi-tenant AI knowledge base for organizations. Permission-aware RAG chat answers only from documents the asking user is allowed to see — with citations, audit logs and tenant isolation enforced in the query layer. Real-time team chat with an @DeskWise AI participant, deterministic document generation, Stripe billing and MFA. Deployed on AWS ECS Fargate via Terraform, with Bedrock through the task role and no API keys.",
    chips: ["Next.js", "Django DRF", "pgvector RAG", "Celery", "Redis", "AWS ECS Fargate", "Terraform"],
    href: "https://github.com/SenseiSaad/openvault",
    live: "https://deskwise.saadops.site",
    caseStudy: "/projects/deskwise",
  },
];

export default function Works() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = root.current!;
    revealOnScroll(el);
    el.querySelectorAll<HTMLElement>("[data-split]").forEach((h) => splitReveal(h));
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
              Three builds,
              <br />
              in production.
            </h2>
          </div>
          <p className="note" data-reveal>
            Three builds from 2026, each deployed and kept running. Scroll
            to flip through them.
          </p>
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
                  {w.idx} / 03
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
                  <a
                    className="work-screen__link"
                    href={w.href}
                    target="_blank"
                    rel="noreferrer"
                  >
                    GitHub <span className="arr">→</span>
                  </a>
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
