"use client";

import { useEffect, useRef } from "react";
import RepoTree from "./RepoTree";
import { revealOnScroll, splitReveal } from "@/lib/gsap";

const FACTS = [
  { k: "Experience", v: "3+ years" },
  { k: "Live projects", v: "3+" },
  { k: "Working", v: "Remote, US clients" },
];

export default function About() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = root.current!;
    revealOnScroll(el);
    el.querySelectorAll<HTMLElement>("[data-split]").forEach((h) => splitReveal(h));


  }, []);

  return (
    <section className="about section" id="about" ref={root}>
      <div className="container">
        <div className="about__grid">
          <div>
            <span className="label" data-reveal>
              About
            </span>
            <h2 className="h-sec about__head" data-split>
              I keep things online.
            </h2>
            <div className="about__body lead" data-reveal>
              <p>
                <span className="hi">Hi, I&rsquo;m Saad.</span> I deploy Linux
                applications on AWS with Terraform and GitHub Actions, and I
                have worked production incidents on a live EC2 server, from
                out-of-memory builds to a migration with DNS and SSL cutover.
                I am currently a Backend AI Engineer intern at FlyRank AI, and
                I am looking for Cloud and DevOps roles, remote or on site in
                Lahore.
              </p>
            </div>
            <ul className="about__tools" data-reveal>
              <li>AWS</li>
              <li>Terraform</li>
              <li>Docker</li>
              <li>GitHub Actions</li>
              <li>Nginx</li>
              <li>PostgreSQL</li>
              <li>Redis</li>
              <li>Django</li>
            </ul>
          </div>

          <div className="about__panel" data-reveal>
            <RepoTree />
          </div>
        </div>

        <div className="about__stats" data-reveal>
          {FACTS.map((f) => (
            <div className="stat" key={f.k}>
              <div className="stat__num stat__num--text">{f.v}</div>
              <div className="stat__label">{f.k}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
