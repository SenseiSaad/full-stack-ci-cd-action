# Deskwise (OpenVault) — Portfolio Project

> Private, multi-tenant AI knowledge base for organizations: bring your own
> documents, ask questions in plain language, get grounded answers with
> citations — with strict tenant isolation, permission-aware retrieval, audit
> logs, and a production-grade AWS deployment pipeline.

- **Role:** Solo full-stack engineer (design, backend, frontend, infrastructure, docs)
- **Stack:** Next.js 16 (React 19, TypeScript, Tailwind 4) · Django 5 / DRF · PostgreSQL + pgvector · Redis · Celery · WebSockets (Django Channels) · AWS (ECS Fargate, RDS, S3, ElastiCache, Bedrock, Terraform)
- **Scale:** ~23k lines of Python (backend), ~20k lines of TypeScript/React (frontend), 318 backend tests + frontend Vitest suite
- **Repo:** github.com/SenseiSaad/openvault

---

## The problem

Companies and institutions sit on hundreds of documents — HR policies,
contracts, SOPs, reports. Finding an answer means searching folders or asking
a colleague. Generic AI chatbots can't be used because company data would
leave the tenant boundary, answers aren't traceable to a source, and there's
no access control per document or person.

Deskwise is a self-hostable answer: a document repository where every question
is answered **only** from documents the asking user is actually allowed to
see, with citations, audit trails, and per-company feature control.

## What it does

- **Permission-aware RAG chat** — hybrid retrieval (70% dense pgvector cosine + 30% BM25 keyword) scoped to the caller's allowed documents. Answers stream token-by-token with exact source citations, and the assistant explicitly says when the answer isn't in the documents. Multi-turn conversations with history, ratings, and i18n replies (English, Urdu/Roman Urdu, Spanish, French, German, Arabic, Portuguese).
- **Strict multi-tenancy** — every document, chunk, user, and audit row carries a company foreign key; all queries filter by it. Cross-tenant leakage is enforced-against at the query layer and covered by a 17-case isolation test matrix.
- **Least-privilege document ACLs** — three scopes per document (company / department / named individuals), plus single-document shares with partner companies (grant, download permission, instant revocation).
- **Team chat with the AI in the room** — real-time WebSocket chat: rooms, typing indicators, presence, replies, pins, reactions, @mentions, document attachments, and an AI participant (@DeskWise) that answers from company documents inside the conversation. Optimistic sending renders messages instantly and reconciles on server echo.
- **Deterministic document generation (DocGen)** — HR forms, leave requests, expense claims and official letters filled from real employee/company profile data by a rule-based template engine (no hallucinated personal details, no model cost), exported to .docx / .pdf / .md / .txt.
- **QR attendance tracking** — HMAC-signed short-lived tokens bound to the company's access code, with a warn-only safety mode (strikes are flagged for HR, accounts are never auto-locked).
- **Compliance surface** — audit logs of who did what and when, per-company usage metering, plan quotas (seats / docs / storage / monthly AI asks) enforced at the API layer, Stripe billing, MFA, and per-company feature toggles (attendance, DocGen, chat) that hide the UI and return 403 at the API.
- **BYO AI** — plug in your own provider (AWS Bedrock, Gemini, OpenAI, or a local Ollama) per company; keys are encrypted at rest, custom endpoints pass an SSRF guard. Embedding-model drift is detected and documents are flagged for re-index.

## Architecture

One origin, three ECS services, one Terraform stack:

```
Route 53 → ALB (TLS 1.3)
  ├─ /api/*  → Django (gunicorn)   → RDS PostgreSQL 16 + pgvector
  │                                 → ElastiCache Redis
  │                                 → S3 (versioned, tenant-prefixed)
  │                                 → Bedrock via IAM task role (no API keys)
  ├─ /*      → Next.js standalone
  └─ WebSocket → Django Channels (+ channels-redis)
Celery worker: extract → chunk → embed (Titan v2, 1024-d) → pgvector
EventBridge nightly: pg_dump to encrypted backups bucket
```

Highlights:

- **Keyless AI on AWS** — model calls authenticate with the ECS task role, scoped to specific Bedrock model/inference-profile ARNs. No secrets in the app for AI calls.
- **Streaming RAG** — retrieval cost is visible as the first NDJSON event (sources), then tokens stream from the model; per-answer token usage is logged as a structured `llm_usage` line for cost monitoring and alarms.
- **CI/CD with OIDC** — GitHub Actions authenticates to AWS via OIDC (no static credentials); separate build/plan/apply roles, staging-first deploys, rollback workflow, gitleaks-guarded secrets flow.
- **Observability** — `/api/health` (DB + S3 readiness) and liveness probes, CloudWatch alarms for LLM errors/tokens, ALB 5xx, RDS pressure, AWS Budgets with SNS alerts.

## Measured performance

Load-tested locally (k6, ~1,000-chunk corpus, simulated 150 ms model latency):

- Ask time-to-first-byte: **15 ms median** (1 user) / 172 ms median at 5–15 concurrent users — this is the retrieval pipeline itself; model latency adds on top.
- **0% errors** across 176 streamed asks at 15 concurrent users; browse endpoints p95 < 1.5 s at 10 concurrent users.

## Security & correctness practices

- HttpOnly JWT cookie sessions (15-min access + rotating 7-day refresh), silent refresh interceptor, token revocation on logout/reset.
- Sliding-window rate limiting (Redis-backed) on login, registration, password resets, and search.
- SSRF guard on user-supplied LLM endpoints; Fernet encryption for provider keys.
- 318 backend tests: tenant-isolation matrix, ACL edge cases, feature guards, billing failure paths, MFA, crypto, pgvector behavior, endpoint coverage — plus frontend Vitest + Testing Library.
- Infrastructure-as-code linted (tflint) and security-scanned (Checkov, 258 checks passing).

## Engineering decisions I'd highlight

1. **Tenancy enforced in the query layer, not the view layer.** Isolation is a database-query invariant with a dedicated test matrix, not a convention developers have to remember.
2. **Deterministic DocGen next to generative AI.** Anything that becomes an official HR/legal document is filled by rules from profile data — no hallucinated names, dates, or amounts — while chat stays generative where that's the right tool.
3. **Fail-safe legal features.** Attendance auto-discipline ships warn-only: the system records and flags, humans decide. Prevents the worst failure mode of automation in HR.
4. **Streaming as a UX and observability contract.** The first stream event is the cited sources, so users see retrieval working before the first token — and the pipeline's own latency is separately measurable from model latency.
5. **Feature flags per tenant.** The same deployment serves "document search only" companies and full HR suites; toggles are enforced at the API (403) and mirrored in the UI.

## Links

- Repo: `github.com/SenseiSaad/openvault`
- Architecture deep-dive: `docs/ARCHITECTURE.md` · Deployment runbook: `docs/DEPLOY.md` · Security: `docs/SECURITY.md`
- One-line local start: `./scripts/start_local.sh --docker` (Docker Compose: web + API + SQLite; PostgreSQL/pgvector profile available)
