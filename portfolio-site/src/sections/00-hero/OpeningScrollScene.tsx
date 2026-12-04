"use client";

import { useEffect, useRef, type ReactNode } from "react";

export function OpeningScrollScene({ children }: { children: ReactNode }) {
  const sceneRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const scene = sceneRef.current;
    const canvas = scene?.querySelector<HTMLCanvasElement>(".cover-canvas");
    const context = canvas?.getContext("2d", { alpha: false });
    if (!scene || !canvas || !context) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const desktopLayout = window.matchMedia("(min-width: 64.0625rem)");
    const image = new Image();
    image.decoding = "async";
    let animationFrame = 0;
    let canvasWidth = 0;
    let canvasHeight = 0;
    let pixelRatio = 1;

    const drawImage = () => {
      if (!image.complete || !image.naturalWidth || !canvasWidth || !canvasHeight) return;

      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
      context.clearRect(0, 0, canvasWidth, canvasHeight);

      const baseScale = Math.max(canvasWidth / image.width, canvasHeight / image.height);
      const cropScale = baseScale * (desktopLayout.matches ? 1.12 : 1.04);
      const imageWidth = image.width * cropScale;
      const imageHeight = image.height * cropScale;
      const imageX = (canvasWidth - imageWidth) / 2;
      const imageY = (canvasHeight - imageHeight) * (desktopLayout.matches ? 0.58 : 0.5);
      context.drawImage(image, imageX, imageY, imageWidth, imageHeight);
    };

    const resizeCanvas = () => {
      canvas.style.height = `${desktopLayout.matches ? scene.offsetHeight : window.innerHeight}px`;
      const rect = canvas.getBoundingClientRect();
      pixelRatio = Math.min(window.devicePixelRatio || 1, 1.5);
      canvasWidth = rect.width;
      canvasHeight = rect.height;
      canvas.width = Math.round(canvasWidth * pixelRatio);
      canvas.height = Math.round(canvasHeight * pixelRatio);
      drawImage();
    };

    const handleResize = () => {
      resizeCanvas();
      update();
    };

    const update = () => {
      cancelAnimationFrame(animationFrame);
      animationFrame = requestAnimationFrame(() => {
        if (reducedMotion.matches) {
          scene.removeAttribute("data-scroll-motion");
          canvas.style.transform = "scale(1)";
          return;
        }

        scene.dataset.scrollMotion = "true";
        const travel = Math.max(scene.offsetHeight - window.innerHeight, 1);
        const rawProgress = Math.min(1, Math.max(0, -scene.getBoundingClientRect().top / travel));
        const zoom = 1 + Math.sin(Math.PI * rawProgress) * 0.1;
        canvas.style.transform = `scale(${zoom})`;
      });
    };

    image.onload = drawImage;
    image.src = "/00-hero/night-portrait-1800.jpg";
    resizeCanvas();
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", handleResize);
    reducedMotion.addEventListener("change", update);

    return () => {
      cancelAnimationFrame(animationFrame);
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", handleResize);
      reducedMotion.removeEventListener("change", update);
      image.onload = null;
    };
  }, []);

  return (
    <div className="opening-sequence" ref={sceneRef}>
      <div className="opening-background" aria-hidden="true">
        <canvas className="cover-canvas" />
        <div className="opening-background-shade" />
      </div>
      <div className="opening-content">{children}</div>
    </div>
  );
}
