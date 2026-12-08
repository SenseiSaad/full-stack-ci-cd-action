"use client";
import { useEffect, useRef } from "react";
// Layout of the Saas_devops repository, as it appears on GitHub.
const TREE: { d: number; name: string; dir?: boolean }[] = [
  { d: 0, name: ".github/workflows/", dir: true },
  { d: 1, name: "deploy.yml" },
  { d: 1, name: "terraform.yml" },
  { d: 0, name: "backend/", dir: true },
  { d: 0, name: "frontend/", dir: true },
  { d: 0, name: "docker/", dir: true },
  { d: 0, name: "terraform/", dir: true },
  { d: 1, name: "bootstrap/", dir: true },
  { d: 1, name: "environments/dev/", dir: true },
  { d: 1, name: "modules/", dir: true },
  { d: 2, name: "acm   alb   dns   ecr", dir: true },
  { d: 2, name: "ecs   frontend   iam", dir: true },
  { d: 2, name: "monitoring   networking", dir: true },
  { d: 2, name: "rds   secrets", dir: true },
  { d: 0, name: "docker-compose.yml" },
];

export default function RepoTree() {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = ref.current!;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        el.classList.add("is-in");
        io.disconnect();
      },
      { threshold: 0.25 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <figure className="repotree" ref={ref} data-reveal>
      <div className="repotree__bar">
        <span>Saas_devops</span>
        <span>github.com/SenseiSaad</span>
      </div>
      <ul className="repotree__list" aria-label="Repository layout">
        {TREE.map((t, i) => (
          <li
            key={i}
            className={t.dir ? "is-dir" : undefined}
            style={{ paddingLeft: 18 + t.d * 20, ["--i" as string]: i }}
          >
            {t.name}
          </li>
        ))}
      </ul>
      <figcaption className="caption">
        <span>Terraform and CI/CD repository layout</span>
      </figcaption>
    </figure>
  );
}
