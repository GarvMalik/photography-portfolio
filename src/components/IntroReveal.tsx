"use client";
import { useEffect, useRef, useState } from "react";
import { getImageProps } from "next/image";
import gsap from "gsap";
import { introWillPlay } from "@/lib/intro";

// Photo panels that make up the ring (mix of the library)
const PANELS = [
  "/images/tampere-snow/tampere-snow-02.webp", "/images/best-of-all/best-09.jpg",
  "/images/best-of-all/best-14.jpg", "/images/best-of-all/best-07.webp",
  "/images/light-trails/light-trails-04.webp", "/images/best-of-all/best-21.jpg",
  "/images/best-of-all/best-10.webp", "/images/spain/spain-29.webp",
  "/images/thin-ice/thin-ice-01.webp", "/images/best-of-all/best-22.jpg",
  "/images/finland/finland-07.webp", "/images/best-of-all/best-18.jpg",
  "/images/india/india-04.jpg",      "/images/neon/neon-01.webp",
  "/images/best-of-all/best-20.jpg", "/images/spain/spain-40.jpg",
];

// Panels are 116px wide — ask the image optimizer for thumbnails, not originals
const thumb = (src: string) =>
  getImageProps({ src, alt: "", width: 256, height: 384 }).props.src;

const N = PANELS.length;
const STEP = 360 / N;
const RADIUS = 250;

export function IntroReveal() {
  const rootRef  = useRef<HTMLDivElement>(null);
  const tiltRef  = useRef<HTMLDivElement>(null);
  const spinRef  = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [done, setDone] = useState(false);

  useEffect(() => {
    // Skip if it already played this session, or the visitor prefers less motion
    if (!introWillPlay()) {
      const raf = requestAnimationFrame(() => setDone(true));
      return () => cancelAnimationFrame(raf);
    }
    document.body.style.overflow = "hidden";

    const cards = cardRefs.current.filter(Boolean) as HTMLDivElement[];

    // Pre-computed burst targets (stable per card)
    const targets = cards.map(() => ({
      x: gsap.utils.random(-820, 820),
      y: gsap.utils.random(-520, 520),
      z: gsap.utils.random(-150, 460),
      r: gsap.utils.random(-90, 90),
    }));

    // Slow continuous spin (runs the whole time, speeds up subtly)
    const spinTween = gsap.to(spinRef.current, {
      rotateY: "+=360", duration: 16, repeat: -1, ease: "none",
    });

    const tl = gsap.timeline({
      onComplete: () => {
        sessionStorage.setItem("introPlayed", "1");
        setDone(true);
        document.body.style.overflow = "";
      },
    });

    // Initial — a steep near-top view (reads as a circle), cards hidden
    gsap.set(tiltRef.current, { rotateX: 84 });
    gsap.set(cards, { opacity: 0, z: -30 });

    // Phase 1 — the circle assembles & glows (cards fade in)
    tl.to(cards, {
      opacity: 1, z: 0, duration: 1.0,
      stagger: { each: 0.035, from: "random" }, ease: "power2.out",
    }, 0.2);

    // Phase 2 — it cracks open: panels drift outward, more visibly than before
    tl.to(cards, {
      z: 104, duration: 1.1,
      stagger: { each: 0.018, from: "random" }, ease: "power2.inOut",
    }, 1.6);

    // Phase 3 — the whole ring tilts up, revealing it's made of photos.
    // Hero easing personality: slow, luxurious, with a faint elastic settle.
    tl.to(tiltRef.current, {
      rotateX: 11, duration: 1.7, ease: "back.out(1.25)",
    }, 2.5);
    // Camera dolly-in — push ~7% closer as it reveals (stronger 3D presence)
    tl.fromTo(tiltRef.current,
      { scale: 1 },
      { scale: 1.07, duration: 1.9, ease: "power2.inOut" }, 2.5);
    // spin speeds up a touch as it tilts
    tl.to(spinTween, { timeScale: 2.4, duration: 1.2, ease: "power2.in" }, 2.6);

    // Phase 4 — panels detach and float out across the screen
    tl.to(cards, {
      x: (i) => targets[i].x,
      y: (i) => targets[i].y,
      z: (i) => targets[i].z,
      rotation: (i) => targets[i].r,
      opacity: 0,
      duration: 1.3,
      stagger: { each: 0.03, from: "center" },
      ease: "power4.out",
    }, 4.2);

    // Fade the black stage away as the page underneath takes over
    tl.to(rootRef.current, { opacity: 0, duration: 0.7, ease: "power2.inOut" }, 4.9);

    // Debug handle (lets us pause on a frame during review)
    if (typeof window !== "undefined") {
      (window as Window & { __introTL?: gsap.core.Timeline }).__introTL = tl;
      if (window.location.search.includes("introseek")) tl.pause(0);
    }

    // Safety — never trap the user behind the intro
    const frozen = typeof window !== "undefined" && window.location.search.includes("introseek");
    const safety = gsap.delayedCall(frozen ? 100000 : 7, () => {
      setDone(true); document.body.style.overflow = "";
    });

    return () => {
      tl.kill(); spinTween.kill(); safety.kill();
      document.body.style.overflow = "";
    };
  }, []);

  if (done) return null;

  return (
    <div
      ref={rootRef}
      aria-hidden
      style={{
        position: "fixed", inset: 0,
        background: "radial-gradient(120% 90% at 50% 45%, #FBF9F6 0%, #F3F0EA 60%, #E9E5DD 100%)",
        zIndex: 500,
        overflow: "hidden",
        display: "grid", placeItems: "center",
      }}
    >
      <div style={{ perspective: "1500px", perspectiveOrigin: "50% 46%" }}>
        <div ref={tiltRef} style={{ transformStyle: "preserve-3d" }}>
          <div ref={spinRef} style={{ position: "relative", transformStyle: "preserve-3d" }}>
            {PANELS.map((src, i) => {
              // Slight organic asymmetry so it isn't a sterile perfect circle
              const wobble = Math.sin(i * 1.7) * 10;
              const tiltZ  = Math.cos(i * 2.3) * 3;
              return (
                <div
                  key={i}
                  style={{
                    position: "absolute",
                    top: "50%", left: "50%",
                    width: 116, height: 166,
                    marginLeft: -58, marginTop: -83,
                    transformStyle: "preserve-3d",
                    transform: `rotateY(${i * STEP}deg) translateZ(${RADIUS + wobble}px) rotateZ(${tiltZ}deg)`,
                  }}
                >
                  <div
                    ref={el => { cardRefs.current[i] = el; }}
                    style={{
                      position: "relative",
                      width: "100%", height: "100%",
                      backgroundImage: `url("${thumb(src)}")`,
                      backgroundSize: "cover",
                      backgroundPosition: "center",
                      borderRadius: "2px",
                      boxShadow: "0 12px 40px rgba(22,20,15,0.28)",
                      willChange: "transform, opacity",
                    }}
                  >
                    {/* Per-slice lighting: a glass highlight top-left, shadow bottom-right,
                        varied per panel so the 3D facets read with contrast */}
                    <div aria-hidden style={{
                      position: "absolute", inset: 0, borderRadius: "2px", pointerEvents: "none",
                      background: `linear-gradient(135deg,
                        rgba(255,255,255,${(0.05 + 0.12 * Math.abs(Math.sin(i * 1.3))).toFixed(3)}) 0%,
                        rgba(255,255,255,0) 40%,
                        rgba(0,0,0,${(0.10 + 0.24 * Math.abs(Math.cos(i * 0.9))).toFixed(3)}) 100%)`,
                    }} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
