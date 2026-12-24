"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import { chapterIndexEntries, defaultChapter, type ChapterIndexEntry } from "./chapter-index-content";
import styles from "./ChapterIndex.module.css";
import { profileContent } from "../01-about/profile-content";

function ArrowMark({ direction = "up-right", className }: { direction?: "up-right" | "left" | "down"; className?: string }) {
  const paths = {
    "up-right": <><path d="M4.5 11.5 11.5 4.5" /><path d="M5 4.5h6.5V11" /></>,
    left: <><path d="M10.5 3.5 6 8l4.5 4.5" /><path d="M6 8h8" /></>,
    down: <><path d="M5 9 8 12l3-3" /><path d="M8 4v7" /></>,
  };

  return <svg className={className} viewBox="0 0 16 16" fill="none" aria-hidden="true" focusable="false"><g stroke="currentColor" strokeWidth="1.15" strokeLinecap="square" strokeLinejoin="miter">{paths[direction]}</g></svg>;
}

export default function ChapterIndex() {
  const [activeId, setActiveId] = useState<ChapterIndexEntry["id"]>(defaultChapter.id);
  const [selectedId, setSelectedId] = useState<ChapterIndexEntry["id"] | null>(null);
  const [activeCardIndex, setActiveCardIndex] = useState(0);
  const [previewedCardIndex, setPreviewedCardIndex] = useState<number | null>(null);
  const activeChapter = chapterIndexEntries.find((chapter) => chapter.id === activeId) ?? defaultChapter;
  const activeCard = activeChapter.cards[activeCardIndex] ?? activeChapter.cards[0];
  const isCertificatePreview = activeCard?.imageFit === "contain";

  const selectChapter = useCallback((chapter: ChapterIndexEntry) => {
    setActiveId(chapter.id);
    setSelectedId(chapter.letter ? chapter.id : null);
    setActiveCardIndex(0);
    setPreviewedCardIndex(null);
  }, []);

  const selectCardPreview = (index: number) => {
    setActiveCardIndex(index);
    setPreviewedCardIndex(index);
  };

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const requestedId = params.get("chapter");
    const requestedChapter = chapterIndexEntries.find((chapter) => chapter.id === requestedId);
    const initialSelection = requestedChapter ? window.setTimeout(() => selectChapter(requestedChapter), 0) : undefined;

    const handleChapterSelection = (event: Event) => {
      const requested = (event as CustomEvent<{ id?: string }>).detail?.id;
      const chapter = chapterIndexEntries.find((item) => item.id === requested);
      if (chapter) selectChapter(chapter);
    };
    window.addEventListener("linh:select-chapter", handleChapterSelection);
    return () => { if (initialSelection !== undefined) window.clearTimeout(initialSelection); window.removeEventListener("linh:select-chapter", handleChapterSelection); };
  }, [selectChapter]);

  return (
    <section
      className={styles.index}
      id="chapter-index"
      aria-label="LINH chapter index"
      data-chapter-index
      data-active-chapter={activeId}
    >
      <div className={styles.texture} aria-hidden="true" />
      <div className={styles.inner}>
        <div className={styles.defaultView}>
          <div className={styles.intro}>
            <p className={styles.kicker}>Interactive chapter index <span>/ 04 chapters</span></p>
          </div>

          <div className={styles.approvedLayout}>
            <div className={styles.chapterSelector}>
              <nav className={styles.approvedLetters} style={{ "--active-letter-index": Math.max(0, chapterIndexEntries.filter((item) => item.letter).findIndex((item) => item.id === selectedId)) } as React.CSSProperties} aria-label="Choose a portfolio chapter">
                {chapterIndexEntries.filter((chapter) => chapter.letter).map((chapter) => (
                  <button
                    className={`${selectedId === chapter.id ? styles.activeLetter : ""} ${styles.letterButton}`}
                    type="button"
                    key={chapter.id}
                    data-chapter-trigger={chapter.id}
                    aria-label={`${chapter.letter}, ${chapter.name.toLowerCase()}`}
                    aria-pressed={selectedId === chapter.id}
                    onClick={() => selectChapter(chapter)}
                  >
                    <span className={styles.letter}>{chapter.letter}</span>
                    <span className={styles.letterLabel}>{chapter.name}</span>
                  </button>
                ))}
              </nav>
            </div>
            <div className={styles.approvedWorkspace}>
              <div className={styles.approvedFeatureColumn}>
                <header className={styles.approvedFeatureHeading}>
                  <div><p className={styles.previewNumber}>{activeChapter.number} / {activeChapter.name}</p><h2 id="chapter-preview-title" data-chapter-preview-title aria-live="polite">{activeChapter.previewTitle}</h2></div>
                  <p>{activeChapter.description}</p>
                </header>
                <article key={`${activeChapter.id}-${activeCardIndex}`} className={`${styles.approvedFeature} ${isCertificatePreview ? styles.approvedFeatureCertificate : ""}`} data-chapter-preview-cards={activeChapter.id}>
                  {activeCard?.image ? <Image className={isCertificatePreview ? styles.approvedCertificatePreview : undefined} key={`${activeChapter.id}-${activeCardIndex}-${activeCard.image}`} src={activeCard.image} alt={activeCard.imageAlt ?? ""} fill sizes="(max-width: 56rem) 100vw, 52vw" loading={activeId === "about" && activeCardIndex === 0 ? "eager" : "lazy"} /> : <div className={styles.approvedFeatureArtwork} aria-hidden="true">{activeCard?.title}</div>}
                  {!isCertificatePreview && <div className={styles.approvedFeatureTop}><span>{activeId === "about" ? "PROFILE & TOOLBOX" : `${activeChapter.name} · SELECTED WORK`}</span><span>{String(activeCardIndex + 1).padStart(2, "0")} / {String(activeChapter.cards.length).padStart(2, "0")}</span></div>}
                  {!isCertificatePreview && <div className={styles.approvedFeatureCopy}>
                    <div><p>{activeCard?.label}</p><h3>{activeCard?.title}</h3><span>{activeCard?.description}</span></div>
                    {activeCard && <a href={activeCard.href} aria-label={`Open ${activeCard.title}`}><ArrowMark className={styles.arrowMark} /></a>}
                  </div>}
                </article>
                {isCertificatePreview && activeCard && <div className={styles.approvedCertificateDetails}>
                  <div><span>{activeCard.label}</span><strong>{activeCard.title}</strong><p>{activeCard.description}</p></div>
                  <a href={activeCard.href} aria-label={`Open ${activeCard.title}`}><ArrowMark className={styles.arrowMark} /></a>
                </div>}
                <div className={styles.identity}><strong>Khanh Linh Nguyen</strong><span>AI Project Management · Product Development</span><span>Connecting business, people and technology.</span></div>
              </div>
              <aside className={styles.approvedStoryPanel} aria-label={`${activeChapter.name} stories`}>
                <div className={styles.approvedListHead}><span>{activeId === "about" ? "About overview" : "All chapter projects"}</span><span>{String(activeChapter.cards.length).padStart(2, "0")} {activeChapter.cards.length === 1 ? "story" : "stories"}</span></div>
                <nav className={styles.approvedStoryList} aria-label={`${activeChapter.name} stories`}>
                  {activeChapter.cards.map((card, index) => (
                    <a className={card.outcome ? styles.approvedStoryWithOutcome : undefined} key={`${activeChapter.id}-${card.title}`} href={card.href} aria-current={previewedCardIndex === index ? "true" : undefined} onPointerEnter={() => selectCardPreview(index)} onFocus={() => selectCardPreview(index)}>
                      <i>{String(index + 1).padStart(2, "0")}</i>
                      <span><strong>{card.title}</strong><small>{card.project ? `Project: ${card.project}` : card.label}</small></span>
                      {card.outcome ? <b>{card.outcome}</b> : null}
                    </a>
                  ))}
                </nav>
                {activeId === "about" ? <section className={styles.approvedGlance} aria-label="About Linh at a glance">
                  <h3>A little context</h3>
                  <div className={styles.approvedGlanceGrid}>
                    <div><small>Current role</small><strong>{profileContent.currentRole.title}</strong><span>PMO AI · {profileContent.currentRole.company}</span></div>
                    <div><small>Education</small><strong>{profileContent.education.institution}</strong><span>{profileContent.education.degree}</span></div>
                    <div><small>Focus</small><strong>Project coordination</strong><span>Business analysis · AI product development</span></div>
                    <div><small>Based in</small><strong>{profileContent.personal[0].value}</strong><span>{profileContent.personal[1].value}</span></div>
                  </div>
                </section> : null}
                <div className={styles.approvedBottom}><span>{activeId === "about" ? "Profile, current role and core focus." : "Select a story to open its details."}</span></div>
              </aside>
            </div>
          </div>
        </div>

      </div>
      <div className={styles.edgeNote}><span>Click a letter to choose a chapter · select a story to open details <ArrowMark direction="down" className={styles.arrowMark} /></span><span>LINH · 04 CHAPTERS</span></div>
    </section>
  );
}
