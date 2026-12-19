import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "DocuTrust AI · Saad Waseem",
  description:
    "DocuTrust AI brings company files into one permission-aware search workspace, with answers grounded in cited passages.",
};

const STATS = [
  { num: "6", label: "File categories" },
  { num: "4", label: "Question languages" },
  { num: "6", label: "Workspace roles" },
  { num: "90 days", label: "Question history" },
];

const FEATURES = [
  {
    title: "Answers with citations",
    body: "Answers include numbered sources that open the exact passage, so teammates can check where a response came from.",
  },
  {
    title: "Permission-aware search",
    body: "Document access rules are applied before search. People only get answers from files they can open, with skipped files called out.",
  },
  {
    title: "One index for company files",
    body: "Bring in PDFs, Word and PowerPoint files, spreadsheets, text, and images. Scanned pages are read with OCR on DocuTrust's servers.",
  },
  {
    title: "Roles and controlled sharing",
    body: "Use owner, administrator, department admin, member, viewer, or a custom role. Share a document with a department, selected people, or an external partner.",
  },
  {
    title: "Built for teams",
    body: "Organization workspaces include team chat, review flags, knowledge health, and an audit log. Solo workspaces keep one person's files private.",
  },
  {
    title: "Choose the AI provider",
    body: "Workspaces can use Gemini, AWS Bedrock, OpenAI, Anthropic, or Ollama. With Ollama, document text stays on the server running the model.",
  },
];

const DATA = [
  ["Original files", "Cloudflare R2", "Stored as uploaded, with file versions on eligible plans."],
  ["Passages and vectors", "Neon PostgreSQL", "Passages and search vectors are kept with pgvector; passages are sent to the selected AI provider to build the index."],
  ["Questions and answers", "Neon + AI provider", "The question and retrieved passages are sent to the workspace's chosen provider to generate an answer."],
  ["Activity", "Neon PostgreSQL", "Question history is retained for 90 days, alongside workspace activity."],
  ["Email and billing", "Resend + Stripe", "Account emails use Resend. Card details are held by Stripe, not DocuTrust."],
  ["Security and hosting", "Upstash + Vercel", "Short-lived sign-in counters use Upstash Redis; Vercel hosts the website and API."],
];

const ARCHITECTURE = `Browser
  └─ Next.js / React / Tailwind interface (Vercel)
       └─ Django REST API
            ├─ Celery + Channels: document processing and team features
            ├─ Neon PostgreSQL + pgvector: passages, vectors and activity
            ├─ Cloudflare R2: original files and versions
            ├─ Upstash Redis: short-lived security counters
            └─ Workspace AI provider: Gemini, Bedrock, OpenAI,
               Anthropic, or Ollama`;

const ROLES = [
  "Owner",
  "Administrator",
  "Department admin",
  "Member",
  "Viewer",
  "Custom role",
];

export default function DocuTrustCaseStudy() {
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
            <h1 className="case__title">DocuTrust AI</h1>
            <p className="case__lead">
              Turn company files into one source your team can ask. DocuTrust AI
              indexes documents behind their access rules and answers in plain
              language with the exact passage each answer came from.
            </p>

            <ul className="case__meta">
              <li>
                Product
                <b>Permission-aware document search</b>
              </li>
              <li>
                Languages
                <b>English · Urdu · Roman Urdu · Arabic</b>
              </li>
              <li>
                Stack
                <b>Next.js · Django · PostgreSQL + pgvector</b>
              </li>
              <li>
                Status
                <b>Live product</b>
              </li>
            </ul>

            <div className="case__actions">
              <a
                className="case__cta case__cta--solid"
                href="https://docutrust.saadops.site"
                target="_blank"
                rel="noreferrer"
              >
                Visit DocuTrust AI ↗
              </a>
              <Link className="case__cta" href="/projects/">
                All projects
              </Link>
            </div>
          </header>

          <figure className="case__screenshot-frame">
            <Image
              className="case__screenshot"
              src="/docutrust.png"
              alt="DocuTrust AI landing page showing its document search workspace"
              width={1350}
              height={600}
              priority
            />
          </figure>

          <div className="case__stats">
            {STATS.map((stat) => (
              <div className="case__stat" key={stat.label}>
                <div className="case__stat-num">{stat.num}</div>
                <div className="case__stat-label">{stat.label}</div>
              </div>
            ))}
          </div>

          <section className="case__section">
            <h2>The problem</h2>
            <p>
              Company answers are scattered across policies, contracts,
              spreadsheets, presentations, and notes. Searching each file by
              hand takes time, while a generic chatbot cannot show which source
              supports its answer or respect document-level access.
            </p>
            <p>
              DocuTrust AI brings those files into one searchable workspace.
              Search is limited to documents a person is allowed to open, and
              answers link back to their source passages.
            </p>
          </section>

          <section className="case__section">
            <h2>What it does</h2>
            <div className="case__grid">
              {FEATURES.map((feature) => (
                <article className="case__card" key={feature.title}>
                  <h3>{feature.title}</h3>
                  <p>{feature.body}</p>
                </article>
              ))}
            </div>
          </section>

          <section className="case__section">
            <h2>From upload to a cited answer</h2>
            <p>
              Files are collected, split into passages, protected by workspace
              permissions, indexed for search, and used to answer a question.
              Each response points back to its source, while activity is
              recorded for the workspace.
            </p>
            <pre className="case__arch" aria-label="DocuTrust AI application architecture">
              {ARCHITECTURE}
            </pre>
            <ul className="case__list">
              <li>
                <b>Collect and process.</b> Upload PDF, Word, PowerPoint, CSV,
                text, and image files. OCR reads text from scanned pages on
                DocuTrust's own servers.
              </li>
              <li>
                <b>Search with access rules.</b> Semantic search finds
                candidates, BM25 ranks them, and document permissions are
                checked before content is available to an answer.
              </li>
              <li>
                <b>Answer with sources.</b> Answers include numbered citations
                that open the supporting passage. The interface also shows
                when files were skipped because the person cannot access them.
              </li>
              <li>
                <b>Keep a record.</b> Workspace activity and question history
                help teams review usage; question history is kept for 90 days.
              </li>
            </ul>
          </section>

          <section className="case__section">
            <h2>Access is part of the search</h2>
            <p>
              Documents can be open to the company, limited to a department, or
              shared with selected people. A document can also be shared with an
              outside partner by name. Search uses those rules before retrieving
              passages, rather than filtering only after an answer is generated.
            </p>
            <div className="case__role-list" aria-label="Workspace roles">
              {ROLES.map((role) => (
                <span className="chip" key={role}>
                  {role}
                </span>
              ))}
            </div>
          </section>

          <section className="case__section">
            <h2>Where data goes</h2>
            <p>
              Original files, indexed passages, account activity, and provider
              requests have distinct storage and processing paths. Workspace
              administrators choose the AI provider; with a self-hosted Ollama
              model, document text stays on that server.
            </p>
            <div className="case__grid">
              {DATA.map(([label, service, detail]) => (
                <article className="case__card" key={label}>
                  <h3>{label}</h3>
                  <p>
                    <b>{service}.</b> {detail}
                  </p>
                </article>
              ))}
            </div>
          </section>

          <section className="case__section">
            <h2>Technology</h2>
            <ul className="case__list">
              <li>
                <b>Interface.</b> Next.js, React, and Tailwind CSS.
              </li>
              <li>
                <b>Application.</b> Django, Django REST Framework, Celery, and
                Channels.
              </li>
              <li>
                <b>Search.</b> PostgreSQL with pgvector for semantic retrieval,
                combined with BM25 keyword ranking.
              </li>
              <li>
                <b>Operations.</b> Vercel, Sentry, Stripe, and Resend, with
                Cloudflare R2, Neon PostgreSQL, and Upstash Redis for data
                services.
              </li>
            </ul>
          </section>

          <section className="case__section">
            <h2>Try DocuTrust AI</h2>
            <p>
              Start with a private solo workspace or create an organization for
              your team. Every plan includes cited answers, permission-aware
              search, audit history, and secure sign-in.
            </p>
            <div className="case__actions">
              <a
                className="case__cta case__cta--solid"
                href="https://docutrust.saadops.site"
                target="_blank"
                rel="noreferrer"
              >
                docutrust.saadops.site ↗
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
