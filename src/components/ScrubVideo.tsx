"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { useScroll, useTransform, useMotionValueEvent } from "framer-motion";

interface ScrubVideoProps {
    frames: string[]; // Array of image URLs
    scrollStart?: number; // Start of scroll trigger (0-1)
    scrollEnd?: number;   // End of scroll trigger (0-1)
}

export default function ScrubVideo({ frames, scrollStart = 0, scrollEnd = 0.2 }: ScrubVideoProps) {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const { scrollYProgress } = useScroll();

    // Map scroll range to frame index
    const frameIndex = useTransform(scrollYProgress, [scrollStart, scrollEnd], [0, frames.length - 1]);

    // Store loaded images in a ref to avoid re-renders
    const imagesRef = useRef<HTMLImageElement[]>([]);
    // Track if we have performed the initial render
    const initialRenderDone = useRef(false);

    const renderFrame = useCallback((index: number) => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        // Check if frame exists in ref
        const img = imagesRef.current[index];

        if (!img) return;

        // Clear canvas
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        // Draw image calculating aspect ratio to cover
        const canvasRatio = canvas.width / canvas.height;
        const imgRatio = img.width / img.height;

        let drawWidth, drawHeight, offsetX, offsetY;

        if (imgRatio > canvasRatio) {
            drawHeight = canvas.height;
            drawWidth = img.width * (canvas.height / img.height);
            offsetX = (canvas.width - drawWidth) / 2;
            offsetY = 0;
        } else {
            drawWidth = canvas.width;
            drawHeight = img.height * (canvas.width / img.width);
            offsetX = 0;
            offsetY = (canvas.height - drawHeight) / 2;
        }

        ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
    }, []); // No dependencies as it uses refs

    useEffect(() => {
        // Preload images progressively
        frames.forEach((src, index) => {
            const img = new Image();
            img.src = src;
            img.onload = () => {
                imagesRef.current[index] = img;

                // If this is the first frame and we haven't rendered yet, render it immediately
                if (index === 0 && !initialRenderDone.current) {
                    renderFrame(0);
                    initialRenderDone.current = true;
                }
            };
        });
    }, [frames, renderFrame]);

    useMotionValueEvent(frameIndex, "change", (latest) => {
        const safeIndex = Math.min(Math.max(Math.round(latest as number), 0), frames.length - 1);
        requestAnimationFrame(() => renderFrame(safeIndex));
    });

    // Handle resize to keep canvas full screen
    useEffect(() => {
        const handleResize = () => {
            if (canvasRef.current) {
                canvasRef.current.width = window.innerWidth;
                canvasRef.current.height = window.innerHeight;
                // Re-render current frame
                const currentFrame = Math.round(frameIndex.get());
                const safeIndex = Math.min(Math.max(currentFrame, 0), frames.length - 1);
                renderFrame(safeIndex);
            }
        };

        window.addEventListener('resize', handleResize);
        handleResize(); // Initial size

        return () => window.removeEventListener('resize', handleResize);
    }, [frames, frameIndex, renderFrame]);

    return (
        <canvas
            ref={canvasRef}
            className="fixed top-0 left-0 w-full h-full object-cover -z-10"
            aria-hidden="true"
        />
    );
}
