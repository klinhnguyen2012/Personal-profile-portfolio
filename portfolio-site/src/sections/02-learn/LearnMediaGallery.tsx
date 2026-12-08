"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { PortfolioProject } from "../../lib/projects";
import { getImageDimensions } from "../../lib/image-dimensions";

type GalleryMedia = NonNullable<PortfolioProject["gallery"]>[number];

export default function LearnMediaGallery({ media, label }: { media: GalleryMedia[]; label: string }) {
  const images = media.filter((item) => !item.src.endsWith(".pdf"));
  const dialogRef = useRef<HTMLDialogElement>(null);
  const touchStartX = useRef<number | null>(null);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (activeIndex !== null && !dialog.open) dialog.showModal();
    if (activeIndex === null && dialog.open) dialog.close();
  }, [activeIndex]);

  const close = () => setActiveIndex(null);
  const showPrevious = () => setActiveIndex((index) => index === null ? null : (index - 1 + images.length) % images.length);
  const showNext = () => setActiveIndex((index) => index === null ? null : (index + 1) % images.length);

  const activeImage = activeIndex === null ? undefined : images[activeIndex];

  return <>
    <section className="learn-detail-gallery" aria-label={label} data-learn-gallery>
      {media.map((item) => {
        if (item.src.endsWith(".pdf")) {
          return <figure key={item.src}>
            <iframe src={`${item.src}#toolbar=0&navpanes=0`} title={item.alt} loading="lazy" />
            <figcaption>{item.caption}</figcaption>
          </figure>;
        }

        const imageIndex = images.findIndex((image) => image.src === item.src);
        return <figure key={item.src}>
          <button
            className="learn-gallery-trigger"
            type="button"
            aria-label={`Open image ${imageIndex + 1} of ${images.length}: ${item.caption}`}
            onClick={() => setActiveIndex(imageIndex)}
            data-gallery-image={imageIndex + 1}
          >
            <Image src={item.src} alt={item.alt} {...getImageDimensions(item.src)} sizes="(max-width: 42rem) 100vw, 50vw" loading="lazy" />
          </button>
          <figcaption>{item.caption}</figcaption>
          <span className="visually-hidden">Image {imageIndex + 1} of {images.length}</span>
        </figure>;
      })}
    </section>

    <dialog
      ref={dialogRef}
      className="learn-lightbox"
      aria-label={label}
      onCancel={(event) => { event.preventDefault(); close(); }}
      onClick={(event) => { if (event.target === dialogRef.current) close(); }}
      onTouchStart={(event) => { touchStartX.current = event.changedTouches[0]?.clientX ?? null; }}
      onTouchEnd={(event) => {
        if (touchStartX.current === null) return;
        const distance = event.changedTouches[0]?.clientX - touchStartX.current;
        if (distance > 48) showPrevious();
        if (distance < -48) showNext();
        touchStartX.current = null;
      }}
      onKeyDown={(event) => {
        if (event.key === "ArrowLeft") { event.preventDefault(); showPrevious(); }
        if (event.key === "ArrowRight") { event.preventDefault(); showNext(); }
      }}
      data-gallery-lightbox
    >
      {activeImage && activeIndex !== null && <>
        <header className="learn-lightbox-header">
          <p>{String(activeIndex + 1).padStart(2, "0")} <span>/</span> {String(images.length).padStart(2, "0")}</p>
          <button type="button" onClick={close} aria-label="Close image viewer" data-gallery-close>
            <span aria-hidden="true" />
          </button>
        </header>
        <div className="learn-lightbox-stage">
          {images.length > 1 && <button className="learn-lightbox-nav" type="button" onClick={showPrevious} aria-label="Previous image" data-gallery-previous><span aria-hidden="true" /></button>}
          <figure>
            <Image src={activeImage.src} alt={activeImage.alt} {...getImageDimensions(activeImage.src)} sizes="100vw" loading="eager" />
            <figcaption>{activeImage.caption}</figcaption>
          </figure>
          {images.length > 1 && <button className="learn-lightbox-nav learn-lightbox-nav-next" type="button" onClick={showNext} aria-label="Next image" data-gallery-next><span aria-hidden="true" /></button>}
        </div>
        <p className="learn-lightbox-hint">Use ← → to browse · Esc to close</p>
      </>}
    </dialog>
  </>;
}
