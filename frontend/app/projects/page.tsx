import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import Link from "next/link";

export const metadata = {
  title: "Projects · Saad Waseem",
  description: "Full list of projects by Saad Waseem.",
};

type Project = {
  idx: string;
  name: string;
  tag: string;
  stack: string;
  desc: string;
  links: { label: string; href: string; external?: boolean; accent?: boolean }[];
};

const PROJECTS: Project[] = [
  {
    idx: "01",
    name: "Cloud Infrastructure Automation",
    tag: "Infrastructure as Code",
    stack: "Terraform · AWS · GitHub Actions",
    desc: "A complete, reproducible AWS stack provisioned with Terraform — EC2, RDS PostgreSQL, ECR, Route 53 and locked-down security groups. GitHub Actions builds the container image, pushes it to ECR and deploys on every code push using short-lived IAM roles, with health checks and a documented rollback path.",
    links: [
      {
        label: "View on GitHub",
        href: "https://github.com/SenseiSaad/Saas_devops",
        external: true,
      },
    ],
  },
  {
    idx: "02",
    name: "Portfolio Backend & Admin CMS",
    tag: "Backend · REST API · CMS",
    stack: "Django 5 · DRF · PostgreSQL · Docker Compose",
    desc: "The Django REST API behind this site, with a Django admin CMS for adding projects, work experience, logs and contact submissions dynamically — no code change needed to publish content. Cookie-based JWT auth protects admin actions, serializers validate every write, and Docker Compose keeps local and production environments in parity.",
    links: [
      {
        label: "View on GitHub",
        href: "https://github.com/SenseiSaad/Portfolio-backend",
        external: true,
      },
    ],
  },
  {
    idx: "03",
    name: "Deskwise",
    tag: "SaaS · AI Platform",
    stack:
      "Next.js 16 · Django 5 / DRF · PostgreSQL + pgvector · Redis · Celery · AWS ECS · Terraform",
    desc: "Solo full-stack build of a private, multi-tenant AI knowledge base. Permission-aware RAG chat answers only from documents the asking user may see — with citations, audit logs and tenant isolation enforced in the query layer. Real-time team chat, deterministic document generation, Stripe billing and MFA, deployed on AWS ECS Fargate via Terraform and covered by 293 backend tests.",
    links: [
      {
        label: "Live site",
        href: "https://deskwise.saadops.site",
        external: true,
        accent: true,
      },
      {
        label: "Read the case study",
        href: "/projects/deskwise",
        accent: true,
      },
    ],
  },
];

export default function ProjectsPage() {
  return (
    <>
      <Nav />
      <main className="subpage">
        <div className="container">
          <Link href="/" className="subpage__back">
            ← Back home
          </Link>
          <span className="label">All projects</span>
          <h1 className="h-sec" style={{ marginTop: 18 }}>
            Everything I&rsquo;ve built.
          </h1>
          <p className="note" style={{ marginTop: 14, maxWidth: "56ch" }}>
            Three production builds from 2025&ndash;2026. Code is on GitHub where
            it&rsquo;s public.
          </p>

          <div className="subgrid subgrid--projects">
            {PROJECTS.map((p) => (
              <article className="subcard subcard--square" key={p.name}>
                <div className="subcard__top">
                  <span className="subcard__idx">{p.idx}</span>
                  <span className="subcard__tag">{p.tag}</span>
                </div>
                <h3>{p.name}</h3>
                <p className="subcard__stack">{p.stack}</p>
                <p className="subcard__desc">{p.desc}</p>
                <div className="subcard__foot">
                  {p.links.map((l) =>
                    l.external ? (
                      <a
                        key={l.label}
                        href={l.href}
                        target="_blank"
                        rel="noreferrer"
                        className={`subcard__link${l.accent ? " subcard__link--accent" : ""}`}
                      >
                        {l.label} ↗
                      </a>
                    ) : (
                      <Link
                        key={l.label}
                        href={l.href}
                        className={`subcard__link${l.accent ? " subcard__link--accent" : ""}`}
                      >
                        {l.label} →
                      </Link>
                    )
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}