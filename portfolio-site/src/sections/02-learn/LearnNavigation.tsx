"use client";

import Link, { type LinkProps } from "next/link";
import { useEffect, type AnchorHTMLAttributes, type ReactNode } from "react";

const positionKey = "learn-return-scroll";

type LearnLinkProps = LinkProps & Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href"> & { children: ReactNode };

export function LearnLink({ onClick, ...props }: LearnLinkProps) {
  return <Link {...props} onClick={(event) => { sessionStorage.setItem(positionKey, String(window.scrollY)); onClick?.(event); }} />;
}

export function LearnBackLink() {
  return <Link className="learn-detail-back" href="/?chapter=learn#chapter-index">← Back to Learn cards</Link>;
}

export function LearnScrollRestorer() {
  useEffect(() => {
    if (!sessionStorage.getItem(`${positionKey}-restore`)) return;
    sessionStorage.removeItem(`${positionKey}-restore`);
    const savedPosition = Number(sessionStorage.getItem(positionKey) ?? 0);
    requestAnimationFrame(() => requestAnimationFrame(() => window.scrollTo({ top: savedPosition, behavior: "auto" })));
  }, []);
  return null;
}
