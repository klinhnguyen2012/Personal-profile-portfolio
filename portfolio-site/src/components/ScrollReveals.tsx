"use client";

import { useEffect } from "react";

export default function ScrollReveals() {
  useEffect(() => {
    const targets = document.querySelectorAll<HTMLElement>(".section-heading h2, .project-grid > *, [data-reveal]");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced || !("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-revealed");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.14 });
    targets.forEach((target, index) => {
      target.style.setProperty("--reveal-delay", `${Math.min(index % 6, 5) * 75}ms`);
      observer.observe(target);
    });
    return () => observer.disconnect();
  }, []);
  return null;
}
