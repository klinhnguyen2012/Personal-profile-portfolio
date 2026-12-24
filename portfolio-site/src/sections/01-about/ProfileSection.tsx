"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import Toolbox from "./Toolbox";
import { profileContent } from "./profile-content";
import { toolboxGroups } from "./toolbox-content";

export default function ProfileSection() {
  const [isExpanded, setIsExpanded] = useState(false);
  const [isRoleCardFlipped, setIsRoleCardFlipped] = useState(false);

  return (
    <section className="portfolio-section frame section-about about-editorial" id="about" aria-labelledby="about-title">
      <div className="about-editorial-layout">
        <div className="about-photo-composition" aria-label="Linh at an award ceremony">
          <figure className="about-photo-main">
            <Image
              src="/01-about/portrait-award.jpg"
              alt="Linh holding her award at an RMIT University Vietnam ceremony"
              fill
              sizes="(max-width: 47.5rem) 88vw, (max-width: 80rem) 42vw, 38vw"
              priority
            />
            <figcaption>RMIT University Vietnam · 2026</figcaption>
          </figure>
          <figure className="about-photo-inset">
            <Image
              src="/01-about/portrait-celebration.jpg"
              alt="Linh celebrating at the same university ceremony"
              fill
              sizes="(max-width: 47.5rem) 38vw, 17vw"
            />
          </figure>
        </div>

        <div className="about-profile-overview">
          <p className="about-section-kicker">02 / About · Profile &amp; Toolbox</p>
          <h1 id="about-title" className="about-profile-title">Who is <span>Linh</span>?</h1>
          <p className="about-profile-lede">
            Connecting business, people and technology. With a background in Digital Marketing and hands-on experience in AI projects, I work at the intersection of Project Management, Business Analysis and Product Development. My focus is turning business needs into actionable plans and coordinating cross-functional teams.
          </p>

          <button
            className={`about-role-card${isRoleCardFlipped ? " is-flipped" : ""}`}
            type="button"
            aria-pressed={isRoleCardFlipped}
            aria-label={isRoleCardFlipped ? "Show current role" : "Show role focus"}
            onClick={() => setIsRoleCardFlipped((flipped) => !flipped)}
          >
            <span className="about-role-card-inner">
              <span className="about-role-card-face about-role-card-front" aria-hidden={isRoleCardFlipped}>
                <span className="about-fact-label">Current role</span>
                <span className="about-role-title">{profileContent.currentRole.title} <span>{profileContent.currentRole.focus}</span></span>
                <span className="about-role-company">{profileContent.currentRole.company}</span>
                <span className="about-role-card-hint">Tap to turn <span aria-hidden="true">↻</span></span>
              </span>
              <span className="about-role-card-face about-role-card-back" aria-hidden={!isRoleCardFlipped}>
                <span className="about-fact-label">Role focus</span>
                <span className="about-role-back-title">{profileContent.currentRole.title} <span>{profileContent.currentRole.focus}</span></span>
                <span className="about-role-company">{profileContent.currentRole.company}</span>
                <span className="about-role-description">{profileContent.currentRole.description}</span>
                <span className="about-role-card-hint">Tap to return <span aria-hidden="true">↻</span></span>
              </span>
            </span>
          </button>

          <div className="about-facts-grid">
            <article>
              <span className="about-fact-label">Education</span>
              <h2>{profileContent.education.institution}</h2>
              <p>{profileContent.education.degree} · {profileContent.education.dates}</p>
            </article>
            <article>
              <span className="about-fact-label">Based in</span>
              <h2>Hanoi, Vietnam</h2>
              <p>Vietnamese (native) · English (IELTS 7.0)</p>
            </article>
          </div>

          <ul className="about-capability-labels" aria-label="Core capability areas">
            {profileContent.capabilityGroups.map((group) => <li key={group.label}>{group.label}</li>)}
          </ul>

          <div className="about-tool-summary">
            <strong>{toolCount} tools</strong>
            <span>{toolboxGroups.map((group) => group.title).join(" · ")}</span>
          </div>

          <button
            className="about-expand-button"
            type="button"
            aria-expanded={isExpanded}
            aria-controls="about-expanded-details"
            onClick={() => setIsExpanded((expanded) => !expanded)}
          >
            <span>{isExpanded ? "Close profile details" : "Explore profile & toolbox"}</span>
            <span className="about-expand-action" aria-hidden="true">{isExpanded ? "−" : "+"}</span>
          </button>
        </div>
      </div>

      <div
        className={`about-expanded${isExpanded ? " is-open" : ""}`}
        id="about-expanded-details"
        aria-hidden={!isExpanded}
        inert={!isExpanded}
      >
        <div className="about-expanded-inner">
          <div className="about-expanded-intro">
            <div>
              <p className="about-section-kicker">How I work</p>
              <h2>Turning needs<br />into progress.</h2>
            </div>
            <p>{profileContent.introduction.description}</p>
          </div>

          <section className="about-expanded-block" aria-labelledby="about-competencies-title">
            <div className="about-expanded-heading">
              <h3 id="about-competencies-title">Core competencies</h3>
              <span>Seven strengths</span>
            </div>
            <ol className="about-competencies">
              {profileContent.competencies.map((competency) => <li key={competency}>{competency}</li>)}
            </ol>
          </section>

          <section className="about-expanded-block" aria-labelledby="about-capabilities-title">
            <div className="about-expanded-heading">
              <h3 id="about-capabilities-title">Capability details</h3>
              <span>Four areas</span>
            </div>
            <div className="about-capabilities-detail">
              {profileContent.capabilityGroups.map((group, index) => (
                <article key={group.label}>
                  <span>{String(index + 1).padStart(2, "0")} · {group.label}</span>
                  <p>{group.detail}</p>
                </article>
              ))}
            </div>
          </section>

          <section className="about-expanded-block about-toolbox-block" aria-label="All tools and methods">
            <Toolbox />
          </section>
        </div>
      </div>

      <div className="about-continue-row">
        <Link href="/#chapter-index">Continue to LINH index <span aria-hidden="true">↓</span></Link>
      </div>
    </section>
  );
}

const toolCount = toolboxGroups.reduce((total, group) => total + group.tools.length, 0);
