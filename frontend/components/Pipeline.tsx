"use client";
import { useEffect, useState } from "react";
import { prefersReducedMotion } from "@/lib/gsap";

// The workflow from the Cloud Infrastructure Automation repo (deploy.yml).
const STEPS = [
  { title: "Push to main", via: "GitHub" },
  { title: "Build the Docker image", via: "GitHub Actions" },
  { title: "Push the image to ECR", via: "Amazon ECR" },
  { title: "Start a new ECS deployment", via: "Amazon ECS Fargate" },
];
const STEP_MS = 950;

export default function Pipeline() {
  const [done, setDone] = useState(0); // steps finished; the next one is running
  const [run, setRun] = useState(0);
  const finished = done >= STEPS.length;

  useEffect(() => {
    if (prefersReducedMotion()) {
      setDone(STEPS.length);
      return;
    }
    setDone(0);
    const first = run === 0 ? 2800 : 500; // first run waits for the intro
    const ids = STEPS.map((_, i) => window.setTimeout(() => setDone(i + 1), first + STEP_MS * (i + 1)));
    return () => ids.forEach(window.clearTimeout);
  }, [run]);

  return (
    <figure className="pipe" aria-label="Deploy pipeline from the Cloud Infrastructure Automation project">
      <div className="pipe__head">
        <span>Deploy pipeline</span>
        <span className={`pipe__state${finished ? " is-done" : ""}`} aria-live="polite">
          <i aria-hidden />
          {finished ? "Finished" : "Running"}
        </span>
      </div>
      <ol className="pipe__steps">
        {STEPS.map((s, i) => {
          const state = i < done ? "done" : i === done ? "running" : "pending";
          return (
            <li key={s.title} className={`pipe__step is-${state}`}>
              <span className="pipe__mark" aria-hidden>
                {state === "done" ? (
                  <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M3.5 8.5l3 3 6-7" />
                  </svg>
                ) : state === "running" ? (
                  <span className="pipe__spin" />
                ) : null}
              </span>
              <span className="pipe__text">
                <b>{s.title}</b>
                <i>{s.via}</i>
              </span>
              <span className="sr-only">{state}</span>
            </li>
          );
        })}
      </ol>
      <figcaption className="pipe__foot">
        <span>Cloud Infrastructure Automation</span>
        <button type="button" onClick={() => setRun((r) => r + 1)} disabled={!finished}>
          Run again
        </button>
      </figcaption>
    </figure>
  );
}
