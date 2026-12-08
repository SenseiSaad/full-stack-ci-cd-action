import type { Metadata } from "next";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Deskwise, a multi-tenant AI knowledge base · Saad Waseem",
  description:
    "Case study: Deskwise, a private multi-tenant RAG knowledge base with least-privilege document ACLs and deterministic document generation. A live demo runs on Vercel; the AWS Terraform is written but not applied.",
};

const STATS = [
  { num: "3", label: "Document ACL scopes" },
  { num: "9", label: "Terraform modules" },
  { num: "3", label: "ECS services defined" },
  { num: "2", label: "Terraform environments" },
];

const FEATURES = [
  {
    title: "Permission-aware RAG chat",
    body: "Hybrid retrieval, 70% dense pgvector cosine, 30% BM25 keyword with stemming, scoped to the documents the caller is allowed to see. Answers stream with exact citations, and the assistant says plainly when the documents do not contain the answer.",
  },
  {
    title: "Strict multi-tenancy",
    body: "Every document, chunk, user and audit row carries a company foreign key, and every query filters by it. Cross-tenant leakage is prevented at the database query layer and probed by a dedicated isolation test matrix.",
  },
  {
    title: "Least-privilege ACLs",
    body: "Three scopes per document, company, department, or named individuals, plus one-document shares with partner companies, with download control and instant revocation.",
  },
  {
    title: "Team chat with @DeskWise",
    body: "Real-time rooms over Django Channels: typing, presence, replies, pins, reactions, attachments and an AI participant that answers from company documents inside the conversation. REST and WebSocket paths share the same permission checks.",
  },
  {
    title: "Deterministic DocGen",
    body: "HR forms, leave requests, expense claims and official letters are filled by a rule-based template engine from real profile data, no hallucinated names, dates or amounts, then exported to .docx, .pdf, .md or .txt.",
  },
  {
    title: "BYO AI, zero-cloud option",
    body: "Adapters for Amazon Bedrock, Gemini, OpenAI and Anthropic, plus a fully offline local Ollama path. Provider keys are encrypted at rest, custom endpoints pass an SSRF guard, and embedding-model drift flags documents for re-indexing.",
  },
];

const SECURITY = [
  ["HttpOnly JWT sessions", "15-minute access plus rotating 7-day refresh cookies; tokens never touch localStorage, and refresh tokens are blacklisted on logout, reset or rotation."],
  ["Rate limiting", "Sliding-window limiters backed by Redis protect login, registration, password resets and search."],
  ["Encrypted provider keys", "Per-tenant LLM credentials are encrypted at rest with Fernet (AES-128-CBC + HMAC-SHA256) and never returned by the API."],
  ["SSRF guard", "Customer-supplied LLM base URLs are validated against private and metadata addresses, https only."],
  ["Tenant isolation", "Every retrieval, search and admin query scopes by company at the query layer, not the view layer, with tests that probe direct-ID access across tenants."],
  ["Tests", "The backend pytest suite covers tenant isolation, ACL edge cases, feature guards, billing failure paths, MFA, crypto and pgvector behaviour. The frontend has Vitest tests."],
];

const DECISIONS = [
  {
    title: "Tenancy is a query invariant, not a convention",
    body: "Isolation lives in the database query layer with a dedicated test matrix, so a developer cannot forget a filter and leak another tenant's document.",
  },
  {
    title: "Deterministic documents next to generative chat",
    body: "Anything that becomes an official HR or legal document is filled by rules from profile data. Chat stays generative where that is the right tool; paperwork does not.",
  },
  {
    title: "Fail-safe legal features",
    body: "Attendance discipline ships warn-only. The system records and flags, and a human decides, the worst automation failure in HR is an account locked by a bug.",
  },
  {
    title: "Streaming as a contract",
    body: "The first stream event carries the cited sources, so users see retrieval working before the first token, and pipeline latency stays measurable separately from model latency.",
  },
  {
    title: "Feature flags per tenant",
    body: "The same deployment serves document-search-only companies and full HR suites; toggles hide the UI and return 403 at the API, so the boundary is enforced once.",
  },
];

const ARCHITECTURE = `Route 53 → ALB (TLS 1.3)
  ├─ /api/*   → Django (gunicorn) → RDS PostgreSQL 16 + pgvector
  │                               → ElastiCache Redis
  │                               → S3 (versioned, tenant-prefixed)
  │                               → Bedrock via IAM task role (no API keys)
  ├─ /*       → Next.js standalone (ECS Fargate)
  └─ WebSocket → Django Channels (+ channels-redis)

Celery worker: extract → chunk → embed (1024-d) → pgvector
EventBridge nightly: pg_dump → encrypted backups bucket`;

export default function DeskwiseCaseStudy() {
  return (
    <>
      <Nav />
      <main className="subpage">
        <div className="container case">
          <Link href="/projects/" className="subpage__back">
            ← All projects
          </Link>

          <header className="case__hero">
            <span className="label">Project · SaaS · AI</span>
            <h1 className="case__title">Deskwise</h1>
            <p className="case__lead">
              A private, multi-tenant AI knowledge base for organizations. Bring
              your own documents, ask questions in plain language, and get
              grounded answers with citations, only from what the asking user
              is actually allowed to see.
            </p>

            <ul className="case__meta">
              <li>
                Role
                <b>Solo full-stack engineer</b>
              </li>
              <li>
                Year
                <b>2026</b>
              </li>
              <li>
                Stack
                <b>Django 5 · Next.js 16 · pgvector · AWS</b>
              </li>
              <li>
                Status
                <b>Live demo on Vercel</b>
              </li>
            </ul>

            <div className="case__actions">
              <a
                className="case__cta case__cta--solid"
                href="https://deskwise.saadops.site"
                target="_blank"
                rel="noreferrer"
              >
                Visit live demo ↗
              </a>
              <a
                className="case__cta"
                href="https://github.com/SenseiSaad/openvault"
                target="_blank"
                rel="noreferrer"
              >
                Source on GitHub ↗
              </a>
              <a
                className="case__cta"
                href="https://github.com/SenseiSaad/openvault/blob/main/docs/ARCHITECTURE.md"
                target="_blank"
                rel="noreferrer"
              >
                Architecture doc ↗
              </a>
            </div>
          </header>

          <div className="case__stats">
            {STATS.map((s) => (
              <div className="case__stat" key={s.label}>
                <div className="case__stat-num">{s.num}</div>
                <div className="case__stat-label">{s.label}</div>
              </div>
            ))}
          </div>

          <section className="case__section">
            <h2>The problem</h2>
            <p>
              Companies sit on hundreds of documents, HR policies, contracts,
              SOPs, reports. Finding an answer usually means digging through
              folders or interrupting a colleague. Public AI chatbots are not an
              option: company data would leave the tenant boundary, answers are
              not traceable to a source, and there is no per-document or
              per-person access control.
            </p>
            <p>
              Deskwise is a self-hostable answer to that. It is a document
              repository where every question is answered only from documents
              the asking user may see, with citations, audit trails, and
              per-company feature control.
            </p>
          </section>

          <section className="case__section">
            <h2>What it does</h2>
            <div className="case__grid">
              {FEATURES.map((f) => (
                <article className="case__card" key={f.title}>
                  <h3>{f.title}</h3>
                  <p>{f.body}</p>
                </article>
              ))}
            </div>
          </section>

          <section className="case__section">
            <h2>How it works</h2>
            <p>
              The diagram below is the target AWS architecture. The Terraform
              for it is written and validated, and it has not been applied to
              a live AWS account. The live demo runs on Vercel. The target is one origin, three ECS services and one Terraform stack. The web
              and API share a single ALB origin so HttpOnly cookie sessions work
              without cross-site workarounds.
            </p>
            <pre className="case__arch" aria-label="Deskwise deployment architecture">
              {ARCHITECTURE}
            </pre>
            <ul className="case__list">
              <li>
                <b>Ingestion.</b> Browser uploads land in S3 under a
                tenant-prefixed key; a Celery worker extracts (PDF, DOCX, PPTX,
                TXT, MD, CSV, with OCR fallback), chunks, embeds at 1024
                dimensions and writes vectors into PostgreSQL.
              </li>
              <li>
                <b>Retrieval.</b> A question is embedded, matched with pgvector
                KNN over the caller&rsquo;s allowed documents, reranked with BM25,
                and streamed back as NDJSON, sources first, then tokens.
              </li>
              <li>
                <b>Keyless AI on AWS (target).</b> In the AWS design, model calls
                authenticate with the ECS task role, scoped to specific Bedrock
                model ARNs, so the application holds no model API keys. The
                live demo uses Google Gemini instead.
              </li>
              <li>
                <b>Deploys.</b> The GitHub Actions workflows are written to
                authenticate to AWS through OIDC, deploy to staging first, and
                separate build, plan and apply roles.
                Infrastructure is linted with tflint and scanned with Checkov.
              </li>
            </ul>
          </section>

          <section className="case__section">
            <h2>Security &amp; correctness</h2>
            <ul className="case__list">
              {SECURITY.map(([title, body]) => (
                <li key={title}>
                  <b>{title}.</b> {body}
                </li>
              ))}
            </ul>
          </section>

          <section className="case__section">
            <h2>Measured performance</h2>
            <p>
              Load-tested locally with k6 against a ~1,000-chunk corpus and a
              simulated 150&nbsp;ms model latency, measuring the retrieval and
              streaming pipeline itself:
            </p>
            <ul className="case__list">
              <li>
                <b>15 ms median time-to-first-byte</b> for a single user, and
                172 ms median at 5 to 15 concurrent users. This is retrieval
                time; real model latency adds on top.
              </li>
              <li>
                <b>0% errors</b> across 176 streamed asks at 15 concurrent
                users; authenticated browse endpoints stayed under 1.5 s at p95
                with 10 users.
              </li>
            </ul>
            <p>
              These numbers come from a local Docker host with SQLite and a fake
              provider. They compare the application&rsquo;s own retrieval and
              streaming cost, not AWS capacity, the Terraform config sets
              the launch shape as one API task, scaling on CPU.
            </p>
          </section>

          <section className="case__section">
            <h2>Engineering decisions I&rsquo;d highlight</h2>
            <ol className="case__decisions">
              {DECISIONS.map((d) => (
                <li key={d.title}>
                  <b>{d.title}</b>
                  <span>{d.body}</span>
                </li>
              ))}
            </ol>
          </section>

          <section className="case__section">
            <h2>Status &amp; links</h2>
            <p>
              The live demo runs on Vercel with a managed PostgreSQL database
              and Google Gemini as the AI provider. Vercel serverless
              functions do not support WebSockets, so the real-time team chat
              needs the container setup, which runs locally with Docker
              Compose. Stripe billing is in test mode. I built it end to end:
              design, Django and DRF backend, Next.js frontend, Terraform
              infrastructure, tests and documentation.
            </p>
            <div className="case__actions">
              <a
                className="case__cta case__cta--solid"
                href="https://deskwise.saadops.site"
                target="_blank"
                rel="noreferrer"
              >
                deskwise.saadops.site ↗
              </a>
              <a
                className="case__cta"
                href="https://github.com/SenseiSaad/openvault"
                target="_blank"
                rel="noreferrer"
              >
                github.com/SenseiSaad/openvault ↗
              </a>
              <Link className="case__cta" href="/projects/">
                Back to projects
              </Link>
            </div>
          </section>
        </div>
      </main>
      <Footer />
    </>
  );
}