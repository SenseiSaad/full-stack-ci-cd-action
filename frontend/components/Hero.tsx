"use client";

import { useEffect, useRef, useState } from "react";
import { gsap, splitToChars, prefersReducedMotion } from "@/lib/gsap";
import Pipeline from "./Pipeline";

export default function Hero() {
  const root = useRef<HTMLElement>(null);
  const [pkt, setPkt] = useState("");

  // live Lahore clock
  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-GB", {
      timeZone: "Asia/Karachi",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false,
    });
    const tick = () => setPkt(fmt.format(new Date()));
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, []);

  // scroll-linked drift on the name, and a soft spotlight that follows the pointer
  useEffect(() => {
    if (prefersReducedMotion()) return;
    const el = root.current!;
    const ctx = gsap.context(() => {
      gsap.to(".hero__title .l1", {
        xPercent: -6, ease: "none",
        scrollTrigger: { trigger: el, start: "top top", end: "bottom top", scrub: 0.6 },
      });
      gsap.to(".hero__title .l2", {
        xPercent: 6, ease: "none",
        scrollTrigger: { trigger: el, start: "top top", end: "bottom top", scrub: 0.6 },
      });
    }, el);
    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      el.style.setProperty("--mx", `${e.clientX - r.left}px`);
      el.style.setProperty("--my", `${e.clientY - r.top}px`);
    };
    el.addEventListener("pointermove", move);
    return () => {
      el.removeEventListener("pointermove", move);
      ctx.revert();
    };
  }, []);

  // intro choreography, runs when the loader finishes
  useEffect(() => {
    const start = () => {
      const q = gsap.utils.selector(root);
      const reduced = prefersReducedMotion();
      if (reduced) {
        gsap.set(q("[data-hero]"), { opacity: 1, y: 0 });
        return;
      }

      const line1 = splitToChars(q<HTMLElement>(".hero__title .l1")[0]);
      const line2 = splitToChars(q<HTMLElement>(".hero__title .l2")[0]);

      gsap.set(q("[data-hero]"), { opacity: 0, y: 26 });
      gsap.set([...line1, ...line2], { yPercent: 118 });

      const tl = gsap.timeline({ defaults: { ease: "power4.out" } });
      tl.to(line1, { yPercent: 0, duration: 1.15, stagger: 0.045 }, 0.1)
        .to(line2, { yPercent: 0, duration: 1.15, stagger: 0.045 }, 0.28)
        .to(q(".hero__kicker"), { opacity: 1, y: 0, duration: 0.9 }, 0.5)
        .to(q(".hero__sub"), { opacity: 1, y: 0, duration: 0.9 }, 0.85)
        .to(q(".hero__cta"), { opacity: 1, y: 0, duration: 0.9 }, 1)
        .to(q(".hero__visual"), { opacity: 1, y: 0, duration: 1 }, 0.9)
        .to(q(".hero__bottom"), { opacity: 1, y: 0, duration: 0.9 }, 1.1);
    };

    if (document.documentElement.classList.contains("is-loaded")) {
      start();
      return;
    }
    window.addEventListener("site:loaded", start, { once: true });
    const fallback = window.setTimeout(start, 4500); // safety net
    return () => {
      window.removeEventListener("site:loaded", start);
      window.clearTimeout(fallback);
    };
  }, []);

  return (
    <section className="hero" id="top" ref={root}>
      <div className="hero__spot" aria-hidden />
      <div className="hero__grid">
        <div className="hero__copy">
          <p className="hero__kicker" data-hero>
            Cloud and DevOps engineer · Lahore, Pakistan
          </p>
          <h1 className="hero__title">
            <span className="l1">Saad</span>
            <span className="l2">Waseem</span>
          </h1>
          <p className="hero__sub" data-hero>
            I deploy Linux applications on AWS with Terraform and GitHub
            Actions, and I fix production problems: out-of-memory builds, bad
            startup paths, and server migrations with DNS and SSL cutover.
          </p>
          <div className="hero__cta" data-hero>
            <a href="#projects" data-scroll-to="#projects" className="btn btn--solid">
              View projects <span className="arrow">→</span>
            </a>
            <a href="#contact" data-scroll-to="#contact" className="btn">
              Contact
            </a>
          </div>
        </div>
        <div className="hero__visual" data-hero>
          <Pipeline />
        </div>
      </div>
      <div className="hero__bottom" data-hero>
        <span className="hero__scroll">
          Scroll <span className="line" />
        </span>
        <span>Lahore, Pakistan</span>
        <span>PKT {pkt || "--:--:--"}</span>
      </div>
    </section>
  );
}
