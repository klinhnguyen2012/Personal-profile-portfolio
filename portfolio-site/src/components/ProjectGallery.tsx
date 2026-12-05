"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { getImageDimensions } from "../lib/image-dimensions";
import type { ProjectMedia } from "../lib/project-types";

export default function ProjectGallery({ images }: { images: ProjectMedia[] }) {
  const rasterImages = images.filter((image) => !image.src.endsWith(".pdf"));
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const openerRef = useRef<HTMLButtonElement | null>(null);
  const touchStartX = useRef<number | null>(null);
  const activeImage = activeIndex === null ? null : rasterImages[activeIndex];

  function openImage(index: number, button: HTMLButtonElement) {
    openerRef.current = button;
    setActiveIndex(index);
    dialogRef.current?.showModal();
  }

  function closeImage() {
    dialogRef.current?.close();
    openerRef.current?.focus();
  }

  function moveImage(direction: number) {
    setActiveIndex((index) => index === null ? null : (index + direction + rasterImages.length) % rasterImages.length);
  }

  return (
    <section className="project-detail-gallery" aria-label="Project work samples">
      <div className="project-detail-gallery-heading">
        <h2>Work samples</h2>
        <span>{images.length} {images.length === 1 ? "item" : "items"}{rasterImages.length > 0 ? " · Swipe on mobile or select an image to inspect" : " · PDF document"}</span>
      </div>
      <div className="project-detail-gallery-track">
        {images.map((image) => {
          const rasterIndex = rasterImages.findIndex((item) => item.src === image.src);
          return (
            <figure key={image.src}>
              {rasterIndex < 0 ? (
                <>
                  <iframe src={`${image.src}#toolbar=0&navpanes=0`} title={image.alt} loading="lazy" />
                  <a className="project-gallery-pdf-link" href={image.src} target="_blank" rel="noreferrer">Open PDF ↗</a>
                </>
              ) : (
                <button className="project-gallery-trigger" type="button" data-gallery-trigger onClick={(event) => openImage(rasterIndex, event.currentTarget)} aria-label={`Inspect image ${rasterIndex + 1} of ${rasterImages.length}: ${image.alt}`}>
                  <Image src={image.src} alt={image.alt} {...getImageDimensions(image.src)} sizes="(max-width: 40rem) 85vw, 50vw" loading="lazy" />
                  <span aria-hidden="true">View larger ↗</span>
                </button>
              )}
              <figcaption>{image.caption}</figcaption>
            </figure>
          );
        })}
      </div>

      {rasterImages.length > 0 && (
        <dialog ref={dialogRef} className="project-lightbox" data-gallery-dialog aria-label="Project image viewer" onClose={() => { setActiveIndex(null); openerRef.current?.focus(); }} onClick={(event) => { if (event.target === event.currentTarget) closeImage(); }} onKeyDown={(event) => {
          if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
            event.preventDefault();
            moveImage(event.key === "ArrowRight" ? 1 : -1);
          }
        }}>
          {activeImage && (
            <div className="project-lightbox-inner">
              <div className="project-lightbox-toolbar">
                <span data-gallery-count>{activeIndex! + 1} / {rasterImages.length}</span>
                <button type="button" data-gallery-close onClick={closeImage} aria-label="Close image viewer">Close ×</button>
              </div>
              <figure onTouchStart={(event) => { touchStartX.current = event.touches[0]?.clientX ?? null; }} onTouchEnd={(event) => {
                if (touchStartX.current === null) return;
                const distance = event.changedTouches[0].clientX - touchStartX.current;
                if (Math.abs(distance) > 50) moveImage(distance < 0 ? 1 : -1);
                touchStartX.current = null;
              }}>
                <Image src={activeImage.src} alt={activeImage.alt} {...getImageDimensions(activeImage.src)} sizes="100vw" />
                <figcaption>{activeImage.caption}</figcaption>
              </figure>
              <div className="project-lightbox-actions">
                {rasterImages.length > 1 && <button type="button" onClick={() => moveImage(-1)} data-gallery-previous aria-label="Previous image">← Previous</button>}
                <a href={activeImage.src} target="_blank" rel="noreferrer">Open original ↗</a>
                {rasterImages.length > 1 && <button type="button" onClick={() => moveImage(1)} data-gallery-next aria-label="Next image">Next →</button>}
              </div>
            </div>
          )}
        </dialog>
      )}
    </section>
  );
}
