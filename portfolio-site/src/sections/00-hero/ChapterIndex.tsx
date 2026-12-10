"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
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
  const [activeCardIndex, setActiveCardIndex] = useState(0);
  const [openId, setOpenId] = useState<ChapterIndexEntry["id"] | null>(null);
  const [learnCardIndex, setLearnCardIndex] = useState(0);
  const triggerRefs = useRef(new Map<ChapterIndexEntry["id"], HTMLButtonElement>());
  const backRef = useRef<HTMLButtonElement>(null);
  const indexRef = useRef<HTMLElement>(null);
  const previousOpenId = useRef<ChapterIndexEntry["id"] | null>(null);
  const resetTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const scrollToIndexAfterOpen = useRef(false);
  const activeChapter = chapterIndexEntries.find((chapter) => chapter.id === activeId) ?? defaultChapter;
  const activeCard = activeChapter.cards[activeCardIndex] ?? activeChapter.cards[0];
  const openChapter = chapterIndexEntries.find((chapter) => chapter.id === openId);
  const learnChapter = chapterIndexEntries.find((chapter) => chapter.id === "learn")!;
  const featuredLearnCard = learnChapter.cards[learnCardIndex] ?? learnChapter.cards[0];

  const openCollection = useCallback((chapter: ChapterIndexEntry) => {
    if (resetTimer.current) clearTimeout(resetTimer.current);
    setActiveId(chapter.id);
    setOpenId(chapter.id);
  }, []);

  const selectPreview = (chapter: ChapterIndexEntry) => {
    if (resetTimer.current) clearTimeout(resetTimer.current);
    setActiveId(chapter.id);
    setActiveCardIndex(0);
  };

  const selectCardPreview = (index: number) => {
    if (resetTimer.current) clearTimeout(resetTimer.current);
    setActiveCardIndex(index);
  };

  useEffect(() => {
    const requestedId = new URLSearchParams(window.location.search).get("chapter");
    const requestedChapter = chapterIndexEntries.find((chapter) => chapter.id === requestedId);
    if (requestedChapter) {
      scrollToIndexAfterOpen.current = true;
      requestAnimationFrame(() => openCollection(requestedChapter));
    }

    const handleChapterSelection = (event: Event) => {
      const requested = (event as CustomEvent<{ id?: string }>).detail?.id;
      const chapter = chapterIndexEntries.find((item) => item.id === requested);
      if (chapter) openCollection(chapter);
    };
    window.addEventListener("linh:select-chapter", handleChapterSelection);
    return () => window.removeEventListener("linh:select-chapter", handleChapterSelection);
  }, [openCollection]);

  useEffect(() => {
    if (openId) {
      requestAnimationFrame(() => {
        if (scrollToIndexAfterOpen.current) {
          indexRef.current?.scrollIntoView({
            behavior: "auto",
            block: "start",
          });
          scrollToIndexAfterOpen.current = false;
        }
        backRef.current?.focus({ preventScroll: true });
      });
    } else if (previousOpenId.current) {
      const restoringId = previousOpenId.current;
      requestAnimationFrame(() => triggerRefs.current.get(restoringId)?.focus());
    }
    previousOpenId.current = openId;
  }, [openId]);

  useEffect(() => {
    if (!openId) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      event.preventDefault();
      setOpenId(null);
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [openId]);

  const resetPreviewOnPointerLeave = () => {
    if (resetTimer.current) clearTimeout(resetTimer.current);
    resetTimer.current = setTimeout(() => {
      const focusInsideIndex = indexRef.current?.contains(document.activeElement);
      if (!openId && !focusInsideIndex) {
        setActiveId(defaultChapter.id);
        setActiveCardIndex(0);
      }
    }, 240);
  };

  const renderCard = (chapter: ChapterIndexEntry, card: ChapterIndexEntry["cards"][number], index: number, compact = false) => {
    const isExternal = card.href.startsWith("http");
    return (
      <a
        className={compact ? styles.previewCard : styles.card}
        href={card.href}
        key={`${chapter.id}-${card.title}`}
        data-chapter-card
        target={isExternal ? "_blank" : undefined}
        rel={isExternal ? "noreferrer" : undefined}
      >
        <span className={styles.cardImage}>
          {card.image ? <Image src={card.image} alt={card.imageAlt ?? ""} fill sizes={compact ? "(max-width: 42rem) 42vw, 22vw" : "(max-width: 42rem) 90vw, (max-width: 64rem) 44vw, 25vw"} /> : <span className={styles.cardImagePlaceholder}>Project evidence</span>}
        </span>
        <span className={styles.cardCopy}>
          <span className={styles.cardLabel}>{String(index + 1).padStart(2, "0")} / {card.label}</span>
          <span className={styles.cardTitle}>{card.title}</span>
          <span className={styles.cardDescription}>{card.description}</span>
          {!compact && <span className={styles.cardArrow}><ArrowMark className={styles.arrowMark} /></span>}
        </span>
      </a>
    );
  };

  const renderResources = (chapter: ChapterIndexEntry) => chapter.resources?.length ? (
    <nav className={styles.resources} aria-label={`${chapter.name} resources`}>
      <span>MORE FROM LEARN</span>
      {chapter.resources.map((resource) => <a key={resource.href} href={resource.href} target={resource.href.startsWith("http") ? "_blank" : undefined} rel={resource.href.startsWith("http") ? "noreferrer" : undefined}>{resource.label}<ArrowMark className={styles.arrowMark} /></a>)}
    </nav>
  ) : null;

  const renderRecognition = (chapter: ChapterIndexEntry) => chapter.recognition ? (
    <aside className={styles.recognition} aria-label="Additional recognition">
      <span>Recognition</span>
      <p>{chapter.recognition}</p>
    </aside>
  ) : null;

  const renderCompetitions = (chapter: ChapterIndexEntry) => chapter.competitions?.length ? (
    <section className={styles.competitionList} aria-labelledby={`competitions-${chapter.id}`}>
      <header className={styles.collectionGroupHeading}>
        <h3 id={`competitions-${chapter.id}`}>Competitions &amp; Awards</h3>
        <span>{String(chapter.competitions.length).padStart(2, "0")} results</span>
      </header>
      <div className={styles.competitionRows}>
        {chapter.competitions.map((competition) => (
          <a href={competition.href} key={`${competition.title}-${competition.product}`} className={styles.competitionRow}>
            <span className={styles.competitionYear}>{competition.year}</span>
            <span className={styles.competitionDetails}><strong>{competition.title}</strong><small>Project: {competition.product}</small></span>
            <span className={styles.competitionOutcome}>{competition.outcome}</span>
          </a>
        ))}
      </div>
    </section>
  ) : null;

  return (
    <section
      className={styles.index}
      id="chapter-index"
      ref={indexRef}
      aria-label="LINH chapter index"
      data-chapter-index
      data-active-chapter={activeId}
      onPointerLeave={resetPreviewOnPointerLeave}
    >
      <div className={styles.texture} aria-hidden="true" />
      <div className={styles.inner}>
        <div className={styles.defaultView} hidden={Boolean(openChapter)}>
          <div className={styles.intro}>
            <p className={styles.kicker}>Interactive chapter index <span>/ 05 chapters</span></p>
            <button
              className={`${styles.aboutButton} ${activeId === "about" ? styles.activeAbout : ""}`}
              type="button"
              data-chapter-trigger="about"
              aria-pressed={activeId === "about"}
              ref={(node) => { if (node) triggerRefs.current.set("about", node); }}
              onFocus={() => selectPreview(defaultChapter)}
              onPointerEnter={() => selectPreview(defaultChapter)}
              onClick={() => selectPreview(defaultChapter)}
            >
              About <ArrowMark className={styles.arrowMark} />
            </button>
          </div>

          <div className={styles.approvedLayout}>
            <div className={styles.chapterSelector}>
              <nav className={styles.approvedLetters} aria-label="Preview a portfolio chapter">
                {chapterIndexEntries.filter((chapter) => chapter.letter).map((chapter) => (
                  <button
                    className={`${styles.letterButton} ${activeId === chapter.id ? styles.activeLetter : ""}`}
                    type="button"
                    key={chapter.id}
                    data-chapter-trigger={chapter.id}
                    aria-label={`${chapter.letter}, ${chapter.name.toLowerCase()}`}
                    aria-pressed={activeId === chapter.id}
                    ref={(node) => { if (node) triggerRefs.current.set(chapter.id, node); }}
                    onFocus={() => selectPreview(chapter)}
                    onPointerEnter={() => selectPreview(chapter)}
                    onClick={() => selectPreview(chapter)}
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
                <article className={styles.approvedFeature} data-chapter-preview-cards={activeChapter.id}>
                  {activeCard?.image ? <Image key={`${activeChapter.id}-${activeCardIndex}-${activeCard.image}`} src={activeCard.image} alt={activeCard.imageAlt ?? ""} fill sizes="(max-width: 56rem) 100vw, 52vw" loading={activeId === "about" && activeCardIndex === 0 ? "eager" : "lazy"} /> : <div className={styles.approvedFeatureArtwork} aria-hidden="true">{activeCard?.title}</div>}
                  <div className={styles.approvedFeatureTop}><span>{activeId === "about" ? "PROFILE & TOOLBOX" : `${activeChapter.name} · SELECTED WORK`}</span><span>{String(activeCardIndex + 1).padStart(2, "0")} / {String(activeChapter.cards.length).padStart(2, "0")}</span></div>
                  <div className={styles.approvedFeatureCopy}>
                    <div><p>{activeCard?.label}</p><h3>{activeCard?.title}</h3><span>{activeCard?.description}</span></div>
                    {activeCard && <a href={activeCard.href} aria-label={`Open ${activeCard.title}`}><ArrowMark className={styles.arrowMark} /></a>}
                  </div>
                </article>
                <div className={styles.identity}><strong>Khanh Linh Nguyen</strong><span>AI Project Management · Product Development</span><span>Connecting business, people and technology.</span></div>
              </div>
              <aside className={styles.approvedStoryPanel} aria-label={`${activeChapter.name} stories`}>
                <div className={styles.approvedListHead}><span>{activeId === "about" ? "About overview" : "All chapter projects"}</span><span>{String(activeChapter.cards.length).padStart(2, "0")} {activeChapter.cards.length === 1 ? "story" : "stories"}</span></div>
                <nav className={styles.approvedStoryList} aria-label={`${activeChapter.name} stories`}>
                  {activeChapter.cards.map((card, index) => (
                    <a className={card.outcome ? styles.approvedStoryWithOutcome : undefined} key={`${activeChapter.id}-${card.title}`} href={card.href} aria-current={index === activeCardIndex ? "true" : undefined} onPointerEnter={() => selectCardPreview(index)} onFocus={() => selectCardPreview(index)}>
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
                <div className={styles.approvedBottom}><span>{activeId === "about" ? "Profile, current role and core focus." : "Hover or focus a story to preview it."}</span><a href={activeChapter.overviewHref}>{activeChapter.exploreLabel}<ArrowMark className={styles.arrowMark} /></a></div>
              </aside>
            </div>
          </div>
        </div>

        {chapterIndexEntries.map((chapter) => (
          <section
            className={styles.collectionView}
            id={`chapter-collection-${chapter.id}`}
            key={chapter.id}
            data-chapter-collection={chapter.id}
            aria-labelledby={`chapter-collection-title-${chapter.id}`}
            hidden={openId !== chapter.id}
          >
            <button
              className={styles.backButton}
              type="button"
              data-collection-back
              ref={chapter.id === openId ? backRef : undefined}
              onClick={() => setOpenId(null)}
            >
              <ArrowMark direction="left" className={styles.arrowMark} /> Back to LINH
            </button>
            <div className={styles.collectionHeading}>
              <div>
                <p className={styles.previewNumber}>{chapter.number} / {chapter.name} · SELECTED WORK</p>
                <h2 id={`chapter-collection-title-${chapter.id}`}>{chapter.previewTitle}</h2>
              </div>
              <p>{chapter.description}</p>
            </div>
            {chapter.id === "learn" ? (
              <div className={styles.learnCollection} data-learn-showcase>
                <article className={styles.learnFeature} aria-live="polite" data-learn-feature data-learn-feature-index={learnCardIndex + 1}>
                  <div className={styles.learnFeatureMedia} key={featuredLearnCard?.image ?? featuredLearnCard?.title}>
                    {featuredLearnCard?.image ? <Image src={featuredLearnCard.image} alt={featuredLearnCard.imageAlt ?? ""} fill sizes="(max-width: 64rem) 100vw, 48vw" loading="lazy" /> : <span className={styles.cardImagePlaceholder}>Project evidence</span>}
                    <span className={styles.learnFeatureIndex}>{String(learnCardIndex + 1).padStart(2, "0")} <i>/</i> {String(learnChapter.cards.length).padStart(2, "0")}</span>
                  </div>
                  <div className={styles.learnFeatureCopy}>
                    <p className={styles.learnFeatureLabel}>{featuredLearnCard?.label}</p>
                    <h3>{featuredLearnCard?.title}</h3>
                    <p>{featuredLearnCard?.description}</p>
                    {featuredLearnCard && <a href={featuredLearnCard.href}>Open this story</a>}
                  </div>
                </article>
                <nav className={styles.learnStoryIndex} aria-label="All Learn stories">
                  {learnChapter.cards.map((card, index) => (
                    <a
                      href={card.href}
                      key={`learn-index-${card.title}`}
                      className={styles.learnStoryLink}
                      data-featured={index === learnCardIndex ? "true" : undefined}
                      data-learn-card-index={index + 1}
                      onPointerEnter={() => setLearnCardIndex(index)}
                      onFocus={() => setLearnCardIndex(index)}
                    >
                      <span className={styles.learnStoryNumber}>{String(index + 1).padStart(2, "0")}</span>
                      <span className={styles.learnStoryText}><strong>{card.title}</strong><small>{card.project ? `Project: ${card.project}` : card.label}</small></span>
                      {card.outcome ? <b className={styles.learnStoryOutcome}>{card.outcome}</b> : null}
                    </a>
                  ))}
                </nav>
              </div>
            ) : chapter.id === "innovate" ? (
              <div className={styles.innovateGroups} data-innovate-groups>
                <section className={styles.innovateProjectGroup} data-innovate-projects aria-labelledby="innovate-projects-title">
                  <header className={styles.collectionGroupHeading}>
                    <h3 id="innovate-projects-title">Projects</h3>
                    <span>{String(chapter.cards.length).padStart(2, "0")} projects</span>
                  </header>
                  <div className={`${styles.cards} ${styles.innovateProjectCards}`}>
                    {chapter.cards.map((card, index) => renderCard(chapter, card, index))}
                  </div>
                </section>
                {renderCompetitions(chapter)}
              </div>
            ) : (
              <>
                <div className={styles.cards}>
                  {chapter.cards.map((card, index) => renderCard(chapter, card, index))}
                </div>
              </>
            )}
            {chapter.id !== "innovate" ? renderCompetitions(chapter) : null}
            {renderRecognition(chapter)}
            {renderResources(chapter)}
            <div className={styles.collectionFooter}>
              <span>{chapter.cards.length} selected {chapter.cards.length === 1 ? "story" : "stories"} · More in {chapter.name}</span>
              <a href={chapter.overviewHref}>Explore all {chapter.name}<ArrowMark className={styles.arrowMark} /></a>
            </div>
          </section>
        ))}
      </div>
      <div className={styles.edgeNote}><span>Hover a letter to preview <ArrowMark direction="down" className={styles.arrowMark} /></span><span>LINH · 05 CHAPTERS</span></div>
    </section>
  );
}
