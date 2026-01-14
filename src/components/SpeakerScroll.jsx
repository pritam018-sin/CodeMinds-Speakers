import React, { useEffect, useRef, useState } from 'react';
import { useScroll, useTransform, motion } from 'framer-motion';

const FRAME_COUNT = 240; // Preserving user's update to 240 frames

export default function SpeakerScroll() {
    const containerRef = useRef(null);
    const canvasRef = useRef(null);
    const [images, setImages] = useState([]);
    const [imagesLoaded, setImagesLoaded] = useState(false);

    // Track scroll progress of the container
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"]
    });

    // Map scroll progress (0 to 1) to frame index
    const currentIndex = useTransform(scrollYProgress, [0, 1], [0, FRAME_COUNT - 1]);

    // Preload images
    useEffect(() => {
        const loadImages = async () => {
            const loadedImages = [];
            const promises = [];

            for (let i = 0; i < FRAME_COUNT; i++) {
                const promise = new Promise((resolve, reject) => {
                    const img = new Image();
                    // Adjust index to match 1-based naming: ezgif-frame-001.jpg
                    const paddedIndex = String(i + 1).padStart(3, '0');
                    img.src = `/video_sequence/ezgif-frame-${paddedIndex}.jpg`;
                    img.onload = () => resolve(img);
                    img.onerror = (e) => {
                        console.error(`Failed to load frame ${i}`, e);
                        resolve(null);
                    };
                    loadedImages[i] = img;
                });
                promises.push(promise);
            }

            await Promise.all(promises);
            setImages(loadedImages);
            setImagesLoaded(true);
        };

        loadImages();
    }, []);

    // Canvas Drawing Loop
    useEffect(() => {
        if (!imagesLoaded || !canvasRef.current || images.length === 0) return;

        const canvas = canvasRef.current;
        const ctx = canvas.getContext('2d');

        const render = () => {
            const idx = Math.floor(currentIndex.get());
            const safeIdx = Math.max(0, Math.min(FRAME_COUNT - 1, idx));
            const img = images[safeIdx];

            if (img) {
                // High quality smoothing (from previous fix)
                ctx.imageSmoothingEnabled = true;
                ctx.imageSmoothingQuality = 'high';

                ctx.clearRect(0, 0, canvas.width, canvas.height);

                // Get the logical size of the canvas (CSS pixels)
                const dpr = window.devicePixelRatio || 1;
                // Use canvas internal dimensions / dpr to get CSS logical size
                const canvasLocWidth = canvas.width / dpr;
                const canvasLocHeight = canvas.height / dpr;

                // Calculate scaling to "COVER" (fill screen) - (from previous fix)
                const scale = Math.max(canvasLocWidth / img.width, canvasLocHeight / img.height);

                const w = img.width * scale;
                const h = img.height * scale;

                // Center the image
                const x = (canvasLocWidth - w) / 2;
                const y = (canvasLocHeight - h) / 2;

                ctx.drawImage(img, x, y, w, h);
            }
        };

        // Resize handler (from previous fix)
        const updateCanvasSize = () => {
            const dpr = window.devicePixelRatio || 1;

            // Get the parent element's dimensions
            const rect = canvas.parentElement.getBoundingClientRect();

            // Set actual size in memory (scaled to account for extra pixel density)
            canvas.width = rect.width * dpr;
            canvas.height = rect.height * dpr;

            // Normalize coordinate system to use css pixels
            ctx.scale(dpr, dpr);

            render();
        };

        window.addEventListener('resize', updateCanvasSize);
        updateCanvasSize(); // Initial sizing

        // Subscribing to scroll changes to trigger re-renders
        const unsubscribe = currentIndex.on("change", () => {
            requestAnimationFrame(render);
        });

        // Also initial render
        render();

        return () => {
            window.removeEventListener('resize', updateCanvasSize);
            unsubscribe();
        };
    }, [imagesLoaded, images, currentIndex]);

    if (!imagesLoaded) {
        return (
            <div className="h-screen w-full flex items-center justify-center bg-[#050505] text-white">
                <div className="flex flex-col items-center gap-4">
                    <div className="w-8 h-8 border-4 border-white/20 border-t-white rounded-full animate-spin"></div>
                    <span className="text-sm font-light tracking-widest uppercase opacity-60">Loading Experience</span>
                </div>
            </div>
        );
    }

    return (
        <div ref={containerRef} className="relative h-[400vh] bg-[#050505]">
            <div className="sticky top-0 h-screen w-full overflow-hidden">
                <canvas ref={canvasRef} className="w-full h-full object-contain" />
            </div>

            <OverlayText scrollYProgress={scrollYProgress} />
        </div>
    );
}

function OverlayText({ scrollYProgress }) {
    // Opacity Mappings
    const opacity1 = useTransform(scrollYProgress, [0, 0.15, 0.25], [1, 1, 0]);
    const y1 = useTransform(scrollYProgress, [0, 0.25], [0, -50]);

    const opacity2 = useTransform(scrollYProgress, [0.20, 0.30, 0.40], [0, 1, 0]);
    const x2 = useTransform(scrollYProgress, [0.20, 0.30, 0.40], [-50, 0, -50]);

    const opacity3 = useTransform(scrollYProgress, [0.50, 0.60, 0.70], [0, 1, 0]);
    const x3 = useTransform(scrollYProgress, [0.50, 0.60, 0.70], [50, 0, 50]);

    const opacity4 = useTransform(scrollYProgress, [0.80, 0.90, 1.0], [0, 1, 1]); // Stays visible at end? "Centered CTA"
    const scale4 = useTransform(scrollYProgress, [0.80, 0.90], [0.8, 1]);

    return (
        <div className="absolute inset-0 pointer-events-none">
            {/* Section 1: Intro */}
            <div className="sticky top-0 h-screen flex items-center justify-center">
                <motion.div style={{ opacity: opacity1, y: y1 }} className="text-center z-10 mix-blend-difference">
                    <h1 className="text-6xl md:text-9xl font-bold tracking-tighter text-white mb-4 drop-shadow-2xl">CodeMinds.</h1>
                    <p className="text-2xl text-cyan-400 tracking-[0.5em] uppercase font-light">Pure Sound.</p>
                </motion.div>
            </div>

            {/* Section 2: Left Aligned */}
            <div className="absolute top-[100vh] h-[100vh] w-full flex items-center px-10 md:px-20">
                <motion.div style={{ opacity: opacity2, x: x2 }} className="max-w-md z-10 p-8 glass-panel rounded-2xl border border-white/5 bg-black/40 backdrop-blur-md">
                    <h2 className="text-4xl md:text-6xl font-semibold tracking-tight text-white/90">Precision Engineering.</h2>
                    <p className="mt-4 text-white/60 text-lg leading-relaxed">
                        Crafted from aerospace-grade aluminum. Every chaotic detail aligned for silence.
                    </p>
                </motion.div>
            </div>

            {/* Section 3: Right Aligned */}
            <div className="absolute top-[200vh] h-[100vh] w-full flex items-center justify-end px-10 md:px-20">
                <motion.div style={{ opacity: opacity3, x: x3 }} className="max-w-md text-right z-10 p-8 glass-panel rounded-2xl border border-white/5 bg-black/40 backdrop-blur-md">
                    <h2 className="text-4xl md:text-6xl font-semibold tracking-tight text-white/90">Titanium Drivers.</h2>
                    <p className="mt-4 text-white/60 text-lg leading-relaxed">
                        40mm graphene-coated drivers deliver a soundstage wider than reality.
                    </p>
                </motion.div>
            </div>

            {/* Section 4: CTA */}
            <div className="absolute top-[300vh] h-[100vh] w-full flex items-center justify-center">
                <motion.div style={{ opacity: opacity4, scale: scale4 }} className="text-center z-10">
                    <h2 className="text-5xl md:text-7xl font-bold tracking-tighter text-white/90 mb-8">Hear Everything.</h2>
                    <button className="pointer-events-auto px-8 py-4 bg-white text-black text-lg font-bold rounded-full hover:scale-105 transition-transform duration-300">
                        Pre-order Now
                    </button>
                </motion.div>
            </div>
        </div>
    );
}
