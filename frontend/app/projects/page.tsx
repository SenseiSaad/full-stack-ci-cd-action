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
    stack: "Terraform · AWS ECS Fargate · GitHub Actions",
    desc: "A Django and Next.js task app with its AWS infrastructure written in Terraform: VPC, ALB, ECS Fargate, RDS PostgreSQL, ECR, Route 53, ACM certificates, Secrets Manager, CloudWatch alarms, and S3 with CloudFront for the frontend. GitHub Actions runs terraform plan and apply through OIDC, builds the image, pushes it to ECR and starts a new ECS deployment. Source is on GitHub.",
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
    name: "Portfolio REST API",
    tag: "Backend · REST API",
    stack: "Django REST Framework · Docker · SQLite",
    desc: "A Django REST Framework backend for a portfolio: projects and blogs over a read API, JWT login, and the Django admin for managing content. It runs in Docker with SQLite on a volume, and the repo documents a Gunicorn and Nginx deployment on EC2. This site does not call it yet.",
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
      "Next.js · Django REST · PostgreSQL + pgvector · Redis · Celery · Terraform",
    desc: "A private, multi-tenant AI knowledge base. Permission-aware RAG chat answers only from documents the asking user may see, with citations, audit logs and tenant isolation in the query layer. It also has team chat, rule-based document generation, MFA and Stripe billing in test mode. The live demo runs on Vercel. The Terraform for AWS is written and validated but has not been applied.",
    links: [
      {
        label: "Live demo",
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
            Projects.
          </h1>
          <p className="note" style={{ marginTop: 14, maxWidth: "56ch" }}>
            Three projects from 2026. Each one says what state it is in.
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