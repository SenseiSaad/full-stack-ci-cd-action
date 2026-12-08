"use client";

import { useEffect, useRef } from "react";
import { gsap, prefersReducedMotion, revealOnScroll, splitReveal } from "@/lib/gsap";

const CARDS = [
  {
    idx: "01",
    title: "Cloud (AWS)",
    desc: "Compute, storage, networking and secrets on AWS.",
    list: ["EC2", "S3", "RDS PostgreSQL", "ECR", "ECS Fargate", "Route 53", "IAM", "CloudWatch", "Secrets Manager", "VPC", "Security Groups", "AMI"],
  },
  {
    idx: "02",
    title: "DevOps & Automation",
    desc: "Infrastructure and deploys written as code, run by pipelines.",
    list: ["Terraform", "S3 remote state", "Docker", "Docker Compose", "GitHub Actions CI/CD", "Git", "Bash"],
  },
  {
    idx: "03",
    title: "Linux & Web Servers",
    desc: "Setting up, supervising and recovering Linux servers.",
    list: ["Ubuntu administration", "Nginx reverse proxy", "systemd", "PM2", "SSH", "SSL/TLS Certbot", "DNS"],
  },
  {
    idx: "04",
    title: "Backend Development",
    desc: "REST APIs in Django, plus Node.js and TypeScript at build and deploy level.",
    list: ["Python", "Django", "Django REST Framework", "REST APIs", "JWT authentication", "Node.js", "TypeScript"],
  },
  {
    idx: "05",
    title: "Databases & Caching",
    desc: "Relational data, migrations and caching.",
    list: ["PostgreSQL", "Redis", "SQLite", "Django ORM", "Database migrations"],
  },
  {
    idx: "06",
    title: "Monitoring & Troubleshooting",
    desc: "Reading logs, finding the cause, and writing the fix down.",
    list: ["CloudWatch", "Log analysis", "Incident diagnosis", "Root cause analysis", "Runbook documentation"],
  },
];

export default function Capabilities() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    revealOnScroll(root.current!);
    root.current!.querySelectorAll<HTMLElement>("[data-split]").forEach((h) =>
      splitReveal(h)
    );
    if (prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      gsap.from(".cap__card", {
        y: 36, opacity: 0, duration: 0.9, ease: "power3.out", stagger: 0.09,
        scrollTrigger: { trigger: ".cap__grid", start: "top 82%", once: true },
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section className="cap section" id="skills" ref={root}>
      <div className="container">
        <span className="label" data-reveal>
          Skills
        </span>
        <h2 className="h-sec" style={{ marginTop: 22, maxWidth: "20ch" }} data-split>
          The stack I work with.
        </h2>

        <div className="cap__grid" data-reveal>
          {CARDS.map((c) => (
            <article className="cap__card" key={c.idx}>
              <div>
                <div className="cap__top">
                  <span>{c.idx}</span>
                  <span aria-hidden />
                </div>
                <h3>{c.title}</h3>
                <p className="cap__desc">{c.desc}</p>
              </div>
              <ul className="cap__list">
                {c.list.map((l) => (
                  <li key={l}>{l}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
