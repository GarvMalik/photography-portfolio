"use client";
import { useEffect, useRef, useState, useCallback, type CSSProperties } from "react";
import Image from "next/image";
import gsap from "gsap";
import type { ReelFrame } from "@/lib/reel";

interface Props {
  frames: ReelFrame[];
  startIndex?: number;
  variant?: "minimal" | "rich";   // Selected Works vs Dispatches
  collectionTitle?: string;
  onClose: () => void;
}

const clamp = (n: number, lo: number, hi: number) => Math.max(lo, Math.min(hi, n));

const measure = () => {
  const w = clamp(window.innerWidth * 0.46, 240, 540);
  return { w, h: w * (2 / 3), spacing: w * 0.66 };
};

export function FilmReelViewer({
  frames, startIndex = 0, variant = "minimal", collectionTitle, onClose,
}: Props) {
  const total = frames.length;

  const rootRef   = useRef<HTMLDivElement>(null);
  const stageRef  = useRef<HTMLDivElement>(null);
  const trackRef  = useRef<HTMLDivElement>(null);
  const frameEls  = useRef<Map<number, HTMLDivElement>>(new Map());

  const fF        = useRef({ v: startIndex });   // animated float position
  const curRef    = useRef(startIndex);          // settled integer index
  const animating = useRef(false);
  const drag      = useRef<{ active: boolean; startX: number; startV: number; moved: number }>(
    { active: false, startX: 0, startV: 0, moved: 0 },
  );

  const [current, setCurrent] = useState(startIndex);
  const [expanded, setExpanded] = useState(false);
  const [panelOpen, setPanelOpen] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);

  const contextLabel = collectionTitle ?? "Selected Works";

  // Frame geometry (responsive)
  // state sizes the frames, the ref feeds the animation loop. The viewer only
  // ever mounts from a click, so window is available for the first render.
  const [geom, setGeom] = useState(measure);
  const geomRef = useRef(geom);

  // ── Position every visible frame from the float index ──────────────
  const render = useCallback(() => {
    const f = fF.current.v;
    const { spacing } = geomRef.current;
    frameEls.current.forEach((el, i) => {
      const off = i - f;                         // signed distance from centre
      const a   = Math.abs(off);
      const x   = off * spacing;
      const rotY = clamp(-off * 24, -62, 62);    // the strip curves around a reel
      const z    = -Math.min(a, 4) * 130;        // sides recede
      const sc   = Math.max(0.62, 1 - a * 0.12);
      const op   = Math.max(0.16, 1 - a * 0.4);
      el.style.transform =
        `translate(-50%, -50%) translateX(${x}px) translateZ(${z}px) rotateY(${rotY}deg) scale(${sc})`;
      el.style.opacity = String(op);
      el.style.zIndex = String(100 - Math.round(a * 10));
      // centre frame stays full; sides recede by desaturating and fading toward
      // the paper — on a light ground, darkening reads as muddy, not distant
      el.style.filter = a < 0.5 ? "none" : `saturate(${(1 - Math.min(a, 3) * 0.16).toFixed(2)})`;
    });
  }, []);

  // ── Navigation — mechanical 3-phase advance (resistance → reel → snap) ──
  const animateTo = useCallback((nRaw: number, mechanical = true) => {
    const n = clamp(Math.round(nRaw), 0, total - 1);
    const dir = Math.sign(n - fF.current.v) || 1;
    curRef.current = n;
    setCurrent(n);
    animating.current = true;

    gsap.killTweensOf(fF.current);
    gsap.killTweensOf(trackRef.current);
    const tl = gsap.timeline({ onComplete: () => { animating.current = false; } });

    if (mechanical && n !== Math.round(fF.current.v)) {
      // Phase 1 — resistance: a tiny inverse tug before it gives
      tl.to(fF.current, { v: fF.current.v - 0.07 * dir, duration: 0.1, ease: "power2.out", onUpdate: render });
      // Phase 2+3 — advance, then snap-lock with a faint mechanical overshoot
      tl.to(fF.current, { v: n, duration: 0.62, ease: "back.out(1.1)", onUpdate: render });
      // Reel deformation — the strip dips into depth mid-advance, then returns
      tl.to(trackRef.current, { z: -90, duration: 0.3, ease: "power2.in" }, "<")
        .to(trackRef.current, { z: 0, duration: 0.36, ease: "power3.out" }, ">-0.02");
    } else {
      tl.to(fF.current, { v: n, duration: 0.4, ease: "power3.out", onUpdate: render });
    }
  }, [render, total]);

  const next = useCallback(() => animateTo(curRef.current + 1), [animateTo]);
  const prev = useCallback(() => animateTo(curRef.current - 1), [animateTo]);

  // ── Entrance ───────────────────────────────────────────────────────
  useEffect(() => {
    render();
    const tl = gsap.timeline();
    tl.fromTo(rootRef.current, { opacity: 0 }, { opacity: 1, duration: 0.5, ease: "power2.out" });
    tl.fromTo(stageRef.current,
      { scale: 1.08, y: 30 },
      { scale: 1, y: 0, duration: 0.9, ease: "power3.out" }, 0.05);
    document.body.style.overflow = "hidden";

    const onResize = () => { geomRef.current = measure(); setGeom(geomRef.current); render(); };
    window.addEventListener("resize", onResize);
    return () => { window.removeEventListener("resize", onResize); document.body.style.overflow = ""; };
  }, [render]);

  const handleClose = useCallback(() => {
    gsap.to(rootRef.current, { opacity: 0, duration: 0.4, ease: "power2.in", onComplete: onClose });
  }, [onClose]);

  // ── Keyboard ───────────────────────────────────────────────────────
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (expanded) setExpanded(false);
        else if (panelOpen) setPanelOpen(false);
        else handleClose();
      }
      else if (e.key === "ArrowRight") { if (!expanded) next(); }
      else if (e.key === "ArrowLeft")  { if (!expanded) prev(); }
      else if (e.key === "Enter")      { if (!expanded) setExpanded(true); }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [next, prev, expanded, panelOpen, handleClose]);

  // ── Drag / swipe ───────────────────────────────────────────────────
  const onPointerDown = (e: React.PointerEvent) => {
    if (expanded) return;
    drag.current = { active: true, startX: e.clientX, startV: fF.current.v, moved: 0 };
    gsap.killTweensOf(fF.current);
  };
  const onPointerMove = (e: React.PointerEvent) => {
    if (!drag.current.active) return;
    const dx = e.clientX - drag.current.startX;
    drag.current.moved = Math.max(drag.current.moved, Math.abs(dx));
    fF.current.v = clamp(drag.current.startV - dx / geomRef.current.spacing, -0.4, total - 0.6);
    render();
  };
  const onPointerUp = (e: React.PointerEvent) => {
    if (!drag.current.active) return;
    const wasDrag = drag.current.moved > 8;
    drag.current.active = false;
    if (wasDrag) {
      animateTo(Math.round(fF.current.v), false);
    } else {
      const r = stageRef.current!.getBoundingClientRect();
      const rel = (e.clientX - r.left) / r.width;
      if (rel < 0.32) prev();
      else if (rel > 0.68) next();
      else setExpanded(true);
    }
  };

  // Touch swipe — explicit handlers for mobile browsers that don't reliably fire pointer events
  const onTouchStart = (e: React.TouchEvent) => {
    if (expanded || e.touches.length !== 1) return;
    const t = e.touches[0];
    drag.current = { active: true, startX: t.clientX, startV: fF.current.v, moved: 0 };
    gsap.killTweensOf(fF.current);
  };
  const onTouchMove = (e: React.TouchEvent) => {
    if (!drag.current.active || e.touches.length !== 1) return;
    e.preventDefault();
    const dx = e.touches[0].clientX - drag.current.startX;
    drag.current.moved = Math.max(drag.current.moved, Math.abs(dx));
    fF.current.v = clamp(drag.current.startV - dx / geomRef.current.spacing, -0.4, total - 0.6);
    render();
  };
  const onTouchEnd = (e: React.TouchEvent) => {
    if (!drag.current.active) return;
    const wasDrag = drag.current.moved > 8;
    drag.current.active = false;
    if (wasDrag) {
      animateTo(Math.round(fF.current.v), false);
    } else {
      const t = e.changedTouches[0];
      const r = stageRef.current!.getBoundingClientRect();
      const rel = (t.clientX - r.left) / r.width;
      if (rel < 0.32) prev();
      else if (rel > 0.68) next();
      else setExpanded(true);
    }
  };

  // Index panel — morph the dock up into a glass list
  useEffect(() => {
    const panel = panelRef.current;
    if (!panel) return;
    if (panelOpen) {
      gsap.fromTo(panel, { height: 0, opacity: 0 },
        { height: "min(330px, 46vh)", opacity: 1, duration: 0.5, ease: "power3.out" });
    } else {
      gsap.to(panel, { height: 0, opacity: 0, duration: 0.35, ease: "power2.in" });
    }
  }, [panelOpen]);

  const cur = frames[current];

  return (
    <div
      ref={rootRef}
      role="dialog"
      aria-modal="true"
      aria-label={collectionTitle ? `${collectionTitle} reel` : "Gallery reel"}
      style={{
        position: "fixed", inset: 0, zIndex: 460,
        background: "radial-gradient(120% 100% at 50% 42%, #FAF8F4 0%, #F3F0EA 55%, #EBE7DF 100%)",
        overflow: "hidden",
      }}
    >
      {/* ── Context labels (orientation, top-left) ── */}
      <div style={{
        position: "absolute", top: "26px", left: "var(--page-px)", zIndex: 30, pointerEvents: "none",
      }}>
        <div style={{
          fontSize: "9px", letterSpacing: "0.28em", color: "rgba(22,20,15,0.45)",
          textTransform: "uppercase", fontVariantNumeric: "tabular-nums",
        }}>
          Frame {String(current + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
        </div>
        <div style={{
          fontSize: "clamp(0.95rem, 2.4vw, 1.5rem)", fontWeight: 500, letterSpacing: "-0.01em",
          textTransform: "uppercase", color: "var(--c-fg)", lineHeight: 1, marginTop: "8px",
        }}>
          {contextLabel}
        </div>
        {variant === "rich" && cur?.location && (
          <div style={{
            fontSize: "8px", letterSpacing: "0.24em", color: "rgba(22,20,15,0.42)",
            textTransform: "uppercase", marginTop: "7px",
          }}>
            {cur.location} · {cur.date}
          </div>
        )}
      </div>

      {/* ── Reel stage (display only — interaction handled by the zone layer) ── */}
      <div
        ref={stageRef}
        style={{
          position: "absolute", inset: 0,
          perspective: "1600px", perspectiveOrigin: "50% 50%",
          pointerEvents: "none", touchAction: "pan-y",
        }}
      >
        <div ref={trackRef} style={{
          position: "absolute", top: "50%", left: "50%",
          transformStyle: "preserve-3d", willChange: "transform",
        }}>
          {frames.map((fr, i) => {
            if (Math.abs(i - current) > 4) return null;   // virtualize
            return (
              <div
                key={i}
                ref={el => { if (el) frameEls.current.set(i, el); else frameEls.current.delete(i); }}
                style={{
                  position: "absolute", top: 0, left: 0,
                  width: geom.w, height: geom.h,
                  willChange: "transform, opacity",
                }}
              >
                <ReelFrameEl src={fr.src} alt={fr.alt ?? fr.title ?? ""} />
              </div>
            );
          })}
        </div>
      </div>

      {/* ── Current-frame label (above the dock) ── */}
      <div style={{
        position: "absolute", bottom: "104px", left: 0, right: 0, zIndex: 30,
        textAlign: "center", pointerEvents: "none", padding: "0 var(--page-px)",
      }}>
        {variant === "rich" && cur?.caption && (
          <div style={{
            fontSize: "clamp(11px, 1.4vw, 13px)", color: "rgba(22,20,15,0.66)",
            fontStyle: "italic", maxWidth: "560px", margin: "0 auto", lineHeight: 1.5,
          }}>
            {cur.caption}
          </div>
        )}
        {variant === "minimal" && cur?.title && (
          <div style={{
            fontSize: "11px", letterSpacing: "0.12em", color: "rgba(22,20,15,0.78)", textTransform: "uppercase",
          }}>
            {cur.title}{cur.type ? ` — ${cur.type}` : ""}
          </div>
        )}
      </div>

      {/* ── Interaction + cursor zones (Previous / Expand / Next) — also carries
            drag/swipe so the labels and gestures share one layer ── */}
      <div
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerLeave={(e) => drag.current.active && onPointerUp(e)}
        onTouchStart={onTouchStart}
        onTouchMove={onTouchMove}
        onTouchEnd={onTouchEnd}
        style={{ position: "absolute", inset: 0, zIndex: 10, display: "flex", cursor: "none", touchAction: "pan-y" }}
      >
        <div data-cursor data-cursor-label="PREV"   style={{ flex: "0 0 32%" }} />
        <div data-cursor data-cursor-label="EXPAND" style={{ flex: "1 1 auto" }} />
        <div data-cursor data-cursor-label="NEXT"   style={{ flex: "0 0 32%" }} />
      </div>

      {/* ── Frame index panel — morphs up out of the dock ── */}
      <div
        ref={panelRef}
        className="glass"
        style={{
          position: "absolute", bottom: "94px", left: "50%", transform: "translateX(-50%)",
          width: "min(460px, 88vw)", borderRadius: "18px", overflow: "hidden",
          height: 0, opacity: 0, zIndex: 35,
        }}
      >
        {/* isolated scroll container — Lenis ignores it, no scroll chaining */}
        <div
          data-lenis-prevent
          style={{
            padding: "16px 14px 12px", height: "100%", overflowY: "auto",
            overscrollBehavior: "contain", WebkitOverflowScrolling: "touch", touchAction: "pan-y",
          }}
        >
          <div style={{ fontSize: "8px", letterSpacing: "0.3em", color: "rgba(22,20,15,0.42)", textTransform: "uppercase", margin: "2px 8px 12px" }}>
            {contextLabel} · {total} frames
          </div>
          {frames.map((f, i) => {
            const active = i === current;
            return (
              <button
                key={i}
                onClick={() => { animateTo(i); setPanelOpen(false); }}
                data-cursor
                style={{
                  display: "flex", gap: "16px", alignItems: "baseline", width: "100%",
                  border: "none", padding: "11px 10px", cursor: "none", textAlign: "left",
                  borderRadius: "7px",
                  background: active ? "rgba(22,20,15,0.08)" : "transparent",
                  transition: "background 0.25s",
                }}
              >
                {/* lowest emphasis — frame number */}
                <span style={{ fontSize: "9px", letterSpacing: "0.18em", color: "rgba(22,20,15,0.34)", fontVariantNumeric: "tabular-nums", minWidth: "22px" }}>
                  {String(i + 1).padStart(2, "0")}
                </span>
                {/* highest emphasis — frame title */}
                <span style={{
                  fontSize: "13px", letterSpacing: "0.01em",
                  fontWeight: active ? 500 : 400,
                  color: active ? "var(--c-fg)" : "rgba(22,20,15,0.6)",
                }}>
                  {f.caption ?? f.title ?? `Frame ${i + 1}`}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* ── Bottom glass navigation dock ── */}
      <div style={{
        position: "absolute", bottom: "30px", left: "50%", transform: "translateX(-50%)",
        zIndex: 40, display: "flex", gap: "10px", alignItems: "center",
      }}>
        <div className="glass" style={{ display: "flex", alignItems: "center", gap: "4px", borderRadius: "100px", padding: "6px" }}>
          {/* mobile-only arrows (desktop uses cursor zones / keys / drag) */}
          <button className="reel-arrow" onClick={prev} disabled={current === 0} aria-label="Previous" data-cursor data-cursor-label="PREV"
                  style={dockBtn(current === 0)}>
            <Chevron dir="prev" />
          </button>

          {/* index button + counter */}
          <button
            onClick={() => setPanelOpen(o => !o)}
            aria-label="Frame index" aria-expanded={panelOpen}
            data-cursor data-cursor-label="INDEX"
            style={{
              display: "flex", alignItems: "center", gap: "9px", padding: "8px 16px",
              background: panelOpen ? "rgba(22,20,15,0.10)" : "transparent",
              border: "none", borderRadius: "100px", cursor: "none", color: "var(--c-fg)",
            }}
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#16140F" strokeWidth="2" strokeLinecap="round"><line x1="4" y1="7" x2="20" y2="7"/><line x1="4" y1="12" x2="20" y2="12"/><line x1="4" y1="17" x2="20" y2="17"/></svg>
            <span style={{ fontSize: "12px", letterSpacing: "0.1em", fontVariantNumeric: "tabular-nums", whiteSpace: "nowrap" }}>
              {String(current + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
            </span>
          </button>

          <button className="reel-arrow" onClick={next} disabled={current === total - 1} aria-label="Next" data-cursor data-cursor-label="NEXT"
                  style={dockBtn(current === total - 1)}>
            <Chevron dir="next" />
          </button>
        </div>

        {/* Close */}
        <button
          onClick={handleClose}
          aria-label="Close gallery"
          data-cursor data-cursor-label="CLOSE"
          className="glass"
          style={{ width: 46, height: 46, borderRadius: "50%", display: "grid", placeItems: "center", cursor: "none", color: "var(--c-fg)" }}
        >
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#16140F" strokeWidth="1.8" strokeLinecap="round"><line x1="5" y1="5" x2="19" y2="19"/><line x1="19" y1="5" x2="5" y2="19"/></svg>
        </button>
      </div>

      {/* ── Expanded image mode — the photograph escapes the reel ── */}
      {expanded && cur && (
        <ExpandedImageViewer frame={cur} onClose={() => setExpanded(false)} />
      )}
    </div>
  );
}

/* ── A single film frame: slim dark border, metallic edge, subtle perforations ── */
function ReelFrameEl({ src, alt }: { src: string; alt: string }) {
  return (
    <div style={{
      position: "relative", width: "100%", height: "100%",
      borderRadius: "8px", padding: "7px",
      background: "linear-gradient(160deg, #E6E1D7 0%, #D2CBBE 100%)",
      boxShadow: "0 18px 44px rgba(22,20,15,0.20), inset 0 0 0 1px rgba(22,20,15,0.10), inset 0 1px 0 rgba(255,255,255,0.65)",
    }}>
      {/* perforation hint — abstract sprocket rails, very subtle */}
      <div aria-hidden style={{
        position: "absolute", top: "7px", bottom: "7px", left: "2px", width: "3px",
        background: "repeating-linear-gradient(to bottom, rgba(22,20,15,0.20) 0 3px, transparent 3px 9px)",
        opacity: 0.5, borderRadius: "2px",
      }} />
      <div aria-hidden style={{
        position: "absolute", top: "7px", bottom: "7px", right: "2px", width: "3px",
        background: "repeating-linear-gradient(to bottom, rgba(22,20,15,0.20) 0 3px, transparent 3px 9px)",
        opacity: 0.5, borderRadius: "2px",
      }} />
      <div style={{ position: "relative", width: "100%", height: "100%", overflow: "hidden", borderRadius: "3px" }}>
        <Image src={src} alt={alt} fill sizes="(max-width: 520px) 240px, (max-width: 1174px) 46vw, 540px"
               style={{ objectFit: "cover" }} />
      </div>
    </div>
  );
}

/* ── Expanded viewer with zoom ── */
function ExpandedImageViewer({ frame, onClose }: { frame: ReelFrame; onClose: () => void }) {
  const ref    = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);
  const [zoom, setZoom]     = useState(1);
  const [origin, setOrigin] = useState({ x: 50, y: 50 });
  const pinch = useRef<{ dist: number; cx: number; cy: number } | null>(null);

  useEffect(() => {
    gsap.fromTo(ref.current, { opacity: 0 }, { opacity: 1, duration: 0.4, ease: "power2.out" });
    gsap.fromTo(imgRef.current, { scale: 0.92 }, { scale: 1, duration: 0.7, ease: "power3.out" });
  }, []);

  const onWheel = (e: React.WheelEvent) => {
    e.stopPropagation();
    const img = imgRef.current!;
    const rect = img.getBoundingClientRect();
    setOrigin({
      x: ((e.clientX - rect.left) / rect.width)  * 100,
      y: ((e.clientY - rect.top)  / rect.height) * 100,
    });
    setZoom(z => Math.min(4, Math.max(1, z - e.deltaY * 0.003)));
  };

  const onTouchStart = (e: React.TouchEvent) => {
    if (e.touches.length === 2) {
      const dx = e.touches[0].clientX - e.touches[1].clientX;
      const dy = e.touches[0].clientY - e.touches[1].clientY;
      pinch.current = {
        dist: Math.hypot(dx, dy),
        cx: (e.touches[0].clientX + e.touches[1].clientX) / 2,
        cy: (e.touches[0].clientY + e.touches[1].clientY) / 2,
      };
    }
  };
  const onTouchMove = (e: React.TouchEvent) => {
    if (e.touches.length === 2 && pinch.current) {
      e.preventDefault();
      const dx = e.touches[0].clientX - e.touches[1].clientX;
      const dy = e.touches[0].clientY - e.touches[1].clientY;
      const dist = Math.hypot(dx, dy);
      const img  = imgRef.current!;
      const rect = img.getBoundingClientRect();
      setOrigin({
        x: ((pinch.current.cx - rect.left) / rect.width)  * 100,
        y: ((pinch.current.cy - rect.top)  / rect.height) * 100,
      });
      setZoom(z => Math.min(4, Math.max(1, z * (dist / pinch.current!.dist))));
      pinch.current.dist = dist;
    }
  };
  const onTouchEnd = () => { pinch.current = null; };

  const handleBackdrop = () => {
    if (zoom > 1.1) setZoom(1);
    else onClose();
  };

  return (
    <div
      ref={ref}
      onClick={handleBackdrop}
      data-cursor data-cursor-label={zoom > 1.1 ? "RESET" : "CLOSE"}
      style={{
        position: "absolute", inset: 0, zIndex: 50, background: "rgba(243,240,234,0.95)",
        display: "grid", placeItems: "center", cursor: "none",
      }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        ref={imgRef}
        src={frame.src}
        alt={frame.alt ?? frame.title ?? ""}
        onClick={e => e.stopPropagation()}
        onWheel={onWheel}
        onTouchStart={onTouchStart}
        onTouchMove={onTouchMove}
        onTouchEnd={onTouchEnd}
        style={{
          maxWidth: "86vw", maxHeight: "82vh", objectFit: "contain", display: "block",
          boxShadow: "0 40px 120px rgba(22,20,15,0.28)",
          transform: `scale(${zoom})`,
          transformOrigin: `${origin.x}% ${origin.y}%`,
          transition: zoom === 1 ? "transform 0.35s cubic-bezier(0.16,1,0.3,1)" : "none",
          touchAction: "none",
        }}
      />
      {frame.caption && (
        <div style={{
          position: "absolute", bottom: "32px", left: 0, right: 0, textAlign: "center", padding: "0 var(--page-px)",
          fontSize: "12px", letterSpacing: "0.04em", color: "rgba(22,20,15,0.66)", fontStyle: "italic",
          opacity: zoom > 1.1 ? 0 : 1, transition: "opacity 0.3s",
          pointerEvents: "none",
        }}>
          {frame.caption}
        </div>
      )}

      {/* Close / reset button */}
      <button
        onClick={e => { e.stopPropagation(); zoom > 1 ? setZoom(1) : onClose(); }}
        aria-label={zoom > 1 ? "Reset zoom" : "Close"}
        data-cursor data-cursor-label={zoom > 1 ? "RESET" : "CLOSE"}
        className="glass"
        style={{
          position: "absolute", top: "26px", right: "var(--page-px)",
          border: "none", cursor: "none", color: "var(--c-fg)",
          padding: "8px 16px", borderRadius: "100px",
          fontSize: "9px", letterSpacing: "0.26em", textTransform: "uppercase",
          fontFamily: "var(--font-display)",
        }}
      >
        {zoom > 1 ? "Reset ↺" : "Close ✕"}
      </button>

      <div style={{
        position: "absolute", bottom: "32px", left: 0, right: 0, textAlign: "center",
        fontSize: "8px", letterSpacing: "0.22em", color: "rgba(22,20,15,0.3)",
        textTransform: "uppercase", pointerEvents: "none",
        opacity: zoom > 1.1 || frame.caption ? 0 : 1, transition: "opacity 0.3s",
      }}>
        scroll or pinch to zoom
      </div>
    </div>
  );
}

/* ── Dock arrow (mobile) ── */
const dockBtn = (disabled: boolean): CSSProperties => ({
  width: 38, height: 38, borderRadius: "50%", display: "grid", placeItems: "center",
  background: "rgba(22,20,15,0.06)", border: "none", cursor: "none", color: "var(--c-fg)",
  opacity: disabled ? 0.3 : 1, transition: "opacity 0.2s",
});
function Chevron({ dir }: { dir: "prev" | "next" }) {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#16140F" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
         style={{ transform: dir === "prev" ? "none" : "rotate(180deg)" }}>
      <polyline points="15 18 9 12 15 6" />
    </svg>
  );
}
