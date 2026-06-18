"use client";

import { useEffect, useRef } from "react";

interface ScrollSequenceProps {
  images: HTMLImageElement[];
  progress: number;
  className?: string;
}

export default function ScrollSequence({
  images,
  progress,
  className = "",
}: ScrollSequenceProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || images.length === 0) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Map progress (0 to 1) to frame index
    const frameIndex = Math.min(
      Math.max(Math.floor(progress * (images.length - 1)), 0),
      images.length - 1
    );
    
    const img = images[frameIndex];
    if (!img || !img.complete) return;

    const w = window.innerWidth;
    const h = window.innerHeight;
    const dpr = window.devicePixelRatio || 1;

    // Set internal dimensions to match screen DPI
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    
    // Scale drawing back to CSS pixels
    ctx.resetTransform();
    ctx.scale(dpr, dpr);

    // Cover drawing math
    const imgRatio = img.width / img.height;
    const canvasRatio = w / h;
    
    let drawWidth = w;
    let drawHeight = h;
    let offsetX = 0;
    let offsetY = 0;

    if (imgRatio > canvasRatio) {
      drawWidth = h * imgRatio;
      offsetX = (w - drawWidth) / 2;
    } else {
      drawHeight = w / imgRatio;
      offsetY = (h - drawHeight) / 2;
    }

    ctx.clearRect(0, 0, w, h);
    ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
  }, [images, progress]);

  return (
    <canvas
      ref={canvasRef}
      className={`w-full h-full block ${className}`}
    />
  );
}

