"use client";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { FilmReelViewer } from "@/components/FilmReelViewer";
import { collectionToFrames, type Collection } from "@/lib/reel";

gsap.registerPlugin(ScrollTrigger);

// Themed series — cross-cut the locations. Each opens a real gallery.
const SERIES: (Collection & { cover: string; coverRatio: "2/3" | "3/2" | "3/4" | "4/3" })[] = [
  {
    id: "light-trails", title: "Light Trails", country: "Camera in Motion",
    year: "2026", cover: "/images/light-trails/light-trails-04.webp", coverRatio: "2/3",
    photos: [
      { src: "/images/light-trails/light-trails-01.webp", ratio: "3/2", alt: "A petrol station sign smeared into waves of pink and orange light" },
      { src: "/images/light-trails/light-trails-04.webp", ratio: "2/3", alt: "A petrol station sign fanned out in a half turn" },
      { src: "/images/light-trails/light-trails-05.webp", ratio: "3/2", alt: "A petrol station sign stretched sideways into bars of light" },
    ],
  },
  {
    id: "neon-hours", title: "Neon Hours", country: "Indoors, After Dark",
    year: "2026", cover: "/images/neon/neon-01.webp", coverRatio: "3/2",
    photos: [
      { src: "/images/neon/neon-01.webp", ratio: "3/2", alt: "A row of vintage arcade cabinets under pink light" },
      { src: "/images/neon/neon-02.webp", ratio: "3/2", alt: "An arcade cabinet beside a cartoon mural in blue light" },
      { src: "/images/neon/neon-03.webp", ratio: "3/2", alt: "A neon bar sign above a glowing green menu board" },
      { src: "/images/neon/neon-04.webp", ratio: "3/2", alt: "A pink neon sign above an arcade marquee" },
      { src: "/images/neon/neon-05.webp", ratio: "3/2", alt: "Bottles on a red-lit shelf behind a bar" },
      { src: "/images/neon/neon-08.webp", ratio: "2/3", alt: "A caged lamp glowing red against a brick wall" },
      { src: "/images/neon/neon-09.webp", ratio: "3/2", alt: "Two people at an arcade cabinet under pink light" },
      { src: "/images/neon/neon-13.webp", ratio: "3/2", alt: "Turntables under a desk lamp in front of a graffiti-covered wall" },
      { src: "/images/neon/neon-16.webp", ratio: "2/3", alt: "A typewriter by a cafe window in red light" },
      { src: "/images/neon/neon-14.webp", ratio: "3/2", alt: "A cactus, a menu and wine bottles crowded on a bar" },
      { src: "/images/neon/neon-11.webp", ratio: "3/2", alt: "Two people playing pool under violet light" },
      { src: "/images/neon/neon-15.webp", ratio: "3/2", alt: "A pink plastic figure bent over the neck of a beer bottle" },
      { src: "/images/neon/neon-17.webp", ratio: "3/2", alt: "Colourful overalls hanging along a wall under a yellow ceiling" },
    ],
  },
  {
    id: "lantern-light", title: "Lantern Light", country: "Inside Umashi",
    year: "2026", cover: "/images/lantern-light/lantern-light-04.webp", coverRatio: "3/2",
    photos: [
      { src: "/images/lantern-light/lantern-light-04.webp", ratio: "3/2", alt: "Glowing yellow lanterns above a dark restaurant interior" },
      { src: "/images/lantern-light/lantern-light-01.webp", ratio: "3/2", alt: "A lit table behind a wooden lattice and a printed fabric awning" },
      { src: "/images/lantern-light/lantern-light-02.webp", ratio: "3/2", alt: "The glowing Umashi sign beside hanging pink blossom" },
      { src: "/images/lantern-light/lantern-light-06.webp", ratio: "3/2", alt: "A bartender below a row of hanging glasses and yellow lanterns" },
      { src: "/images/neon/neon-06.webp", ratio: "3/2", alt: "A lantern in front of an amber mural of mountains and cranes" },
    ],
  },
  {
    id: "aurora-frost", title: "Aurora & Frost", country: "Nordic Winter",
    year: "2025 – 26", cover: "/images/finland/finland-11.jpg", coverRatio: "3/4",
    photos: [
      { src: "/images/best-of-all/best-09.jpg", ratio: "3/4", alt: "Northern lights over a dark treeline and distant city lights" },
      { src: "/images/finland/finland-11.jpg", ratio: "4/3", alt: "A birch white with frost against blue sky" },
      { src: "/images/finland/finland-15.jpg", ratio: "3/4", alt: "Frosted grass with the sun coming through the pines" },
      { src: "/images/finland/finland-14.webp", ratio: "4/3", alt: "Pink light on frosted trees above the rooftops" },
      { src: "/images/finland/finland-12.jpg", ratio: "4/3", alt: "A snow-packed road running past a long white building" },
      { src: "/images/finland/finland-16.jpg", ratio: "3/4", alt: "Snow-covered rocks on the shore of a frozen lake" },
      { src: "/images/finland/finland-13.webp", ratio: "4/3", alt: "Footprints crossing a frozen lake at night" },
    ],
  },
  {
    id: "modernisme", title: "Gaudí to Gothic", country: "Barcelona's Buildings",
    year: "2025 – 26", cover: "/images/spain/spain-29.webp", coverRatio: "3/4",
    photos: [
      { src: "/images/spain/spain-03.jpg", ratio: "3/4", alt: "The two gatehouses of Park Güell against the pines" },
      { src: "/images/spain/spain-29.webp", ratio: "3/4", alt: "The rippling front of Casa Batlló" },
      { src: "/images/spain/spain-30.webp", ratio: "3/4", alt: "The spires of Barcelona Cathedral" },
      { src: "/images/spain/spain-28.jpg", ratio: "3/4", alt: "A church door with a garland around it" },
      { src: "/images/spain/spain-33.webp", ratio: "4/3", alt: "A painted dome, seen from directly below" },
      { src: "/images/spain/spain-34.jpg", ratio: "3/4", alt: "The Columbus column from below" },
      { src: "/images/spain/spain-05.jpg", ratio: "3/4", alt: "The cross on top of a Park Güell gatehouse" },
    ],
  },
  {
    id: "golden-hour", title: "Golden Hour", country: "Last Light",
    year: "2025 – 26", cover: "/images/spain/spain-40.jpg", coverRatio: "4/3",
    photos: [
      { src: "/images/spain/spain-43.webp", ratio: "4/3", alt: "Red cloud over the harbour at sunset" },
      { src: "/images/spain/spain-40.jpg", ratio: "4/3", alt: "The palace at Montjuïc just before the lights come on" },
      { src: "/images/best-of-all/best-25.webp", ratio: "4/3", alt: "Palm trees in silhouette after sunset" },
      { src: "/images/spain/spain-41.jpg", ratio: "4/3", alt: "The last sun on a line of seafront buildings" },
      { src: "/images/finland/finland-07.webp", ratio: "2/3", alt: "An orange sunset over an empty crossing" },
      { src: "/images/best-of-all/best-21.jpg", ratio: "4/3", alt: "An amusement park and its tower across the water at dusk" },
    ],
  },
  {
    id: "in-bloom", title: "In Bloom", country: "Flowers and Trees",
    year: "2022 – 26", cover: "/images/best-of-all/best-14.jpg", coverRatio: "3/4",
    photos: [
      { src: "/images/best-of-all/best-14.jpg", ratio: "3/4", alt: "Pink cherry blossom in full bloom" },
      { src: "/images/best-of-all/best-10.webp", ratio: "3/4", alt: "Tall trees against blue sky, seen from the ground" },
      { src: "/images/best-of-all/best-15.jpg", ratio: "3/4", alt: "A shrub covered in small white flowers" },
      { src: "/images/best-of-all/best-18.jpg", ratio: "3/4", alt: "Daisies growing out of gravel" },
      { src: "/images/best-of-all/best-19.jpg", ratio: "3/4", alt: "Purple lupins at the edge of a summer meadow" },
      { src: "/images/india/india-07.jpg", ratio: "2/3", alt: "A single sunflower" },
    ],
  },
  {
    id: "after-dark", title: "After Dark", country: "Night Studies",
    year: "2023 – 26", cover: "/images/india/india-11.webp", coverRatio: "4/3",
    photos: [
      { src: "/images/india/india-11.webp", ratio: "4/3", alt: "A single street lamp against a black sky" },
      { src: "/images/spain/spain-24.jpg", ratio: "3/4", alt: "Boats in a harbour at night" },
      { src: "/images/finland/finland-08.webp", ratio: "4/3", alt: "Green northern lights above a lamplit footpath" },
      { src: "/images/india/india-12.webp", ratio: "4/3", alt: "Brake lights on a mountain road lined with trees" },
      { src: "/images/india/india-13.webp", ratio: "4/3", alt: "A van blurring past a line of traffic at dusk" },
      { src: "/images/night/night-01.webp",     ratio: "3/2", alt: "A brick building lit gold below a tower vanishing into fog" },
      { src: "/images/night/night-02.webp",     ratio: "3/2", alt: "City glow on the horizon beyond a dark forest under stars" },
      { src: "/images/night/night-03.webp", ratio: "3/2", alt: "The illuminated Tietotalo sign on a dark building" },
      { src: "/images/night/night-04.webp", ratio: "3/2", alt: "An ice hockey rink seen from high behind the goal" },
      { src: "/images/night/night-05.webp", ratio: "3/2", alt: "Rows of spectators above the ice at a hockey game" },
      { src: "/images/night/night-06.webp", ratio: "2/3", alt: "A brick brasserie front with a wreath and gold lettering" },
      { src: "/images/night/night-07.webp", ratio: "3/2", alt: "A round brasserie sign and striped awnings against a night sky" },
    ],
  },
];

export function SeriesSection() {
  const sectionRef  = useRef<HTMLElement>(null);
  const headRef     = useRef<HTMLDivElement>(null);
  const rowRefs     = useRef<(HTMLDivElement | null)[]>([]);
  const rowsWrapRef = useRef<HTMLDivElement>(null);
  const imgWrapRef  = useRef<HTMLDivElement>(null);
  const imgInnerRef = useRef<(HTMLImageElement | null)[]>([]);
  const activeIdx   = useRef<number>(-1);

  const [active, setActive] = useState<Collection | null>(null);

  useEffect(() => {
    const section  = sectionRef.current!;
    const rowsWrap = rowsWrapRef.current!;
    const trigger = { trigger: section, start: "top 72%" };
    const ctx = gsap.context(() => {

    gsap.fromTo(headRef.current,
      { opacity: 0, y: 12 },
      { opacity: 1, y: 0, duration: 0.8, ease: "power3.out", scrollTrigger: trigger }
    );
    rowRefs.current.forEach((row, i) => {
      gsap.fromTo(row,
        { opacity: 0, x: -20 },
        { opacity: 1, x: 0, duration: 0.7, delay: i * 0.08,
          ease: "power3.out", scrollTrigger: trigger }
      );
    });
    });

    // ── Hover image reveal ──────────────────────────────────────────
    const wrap = imgWrapRef.current!;

    const onMouseMove = (e: MouseEvent) => {
      if (activeIdx.current < 0) return;
      const relY = e.clientY - section.getBoundingClientRect().top;
      gsap.to(wrap, { y: relY - wrap.offsetHeight / 2, duration: 0.6, ease: "power3.out" });
    };
    section.addEventListener("mousemove", onMouseMove);

    rowRefs.current.forEach((row, i) => {
      if (!row) return;
      row.addEventListener("mouseenter", () => {
        const wasInactive = activeIdx.current < 0;
        activeIdx.current = i;
        // crossfade — previous preview fades out, next fades in + settles
        imgInnerRef.current.forEach((el, j) => {
          if (!el) return;
          gsap.to(el, { opacity: j === i ? 1 : 0, scale: j === i ? 1 : 1.03,
            duration: 0.5, ease: "power2.out", overwrite: true });
        });
        // reveal the panel only when entering the list from outside (no jitter)
        if (wasInactive) {
          gsap.fromTo(wrap,
            { clipPath: "inset(0% 100% 0% 0%)", x: 26 },
            { clipPath: "inset(0% 0% 0% 0%)", x: 0, duration: 0.55, ease: "power4.out" }
          );
        }
      });
    });

    // hide only when the pointer leaves the whole list
    const onLeave = () => {
      activeIdx.current = -1;
      gsap.to(wrap, { clipPath: "inset(0% 0% 0% 100%)", duration: 0.4, ease: "power3.in" });
    };
    rowsWrap.addEventListener("mouseleave", onLeave);

    return () => {
      ctx.revert();
      section.removeEventListener("mousemove", onMouseMove);
      rowsWrap.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  return (
    <section id="series" ref={sectionRef} style={{ borderTop: "0.5px solid var(--c-border)", position: "relative" }}>

      {/* Floating hover preview — ONE fixed-size matted frame for all series,
          so dimensions never shift between rows. Images crossfade inside it. */}
      <div
        ref={imgWrapRef}
        className="hover-preview"
        style={{
          position: "absolute",
          right: "var(--page-px)",
          top: 0,
          width: "clamp(200px, 23vw, 340px)",
          pointerEvents: "none",
          zIndex: 10,
          clipPath: "inset(0% 100% 0% 0%)",
          willChange: "transform, clip-path",
        }}
      >
        <div style={{
          background: "#FDFCFA", borderRadius: "3px", padding: "7%",
          boxShadow: "0 18px 46px rgba(22,20,15,0.18)",
        }}>
          <div style={{ position: "relative", aspectRatio: "3 / 4", overflow: "hidden", background: "#e9e6df" }}>
            {SERIES.map((s, i) => (
              <Image
                key={s.id}
                ref={el => { imgInnerRef.current[i] = el; }}
                src={s.cover}
                alt=""
                fill
                sizes="340px"
                style={{
                  objectFit: "cover",
                  opacity: 0, transform: "scale(1.03)", willChange: "opacity, transform",
                }}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Header */}
      <div ref={headRef} style={{
        display: "flex", justifyContent: "space-between", alignItems: "baseline",
        padding: "2.5rem var(--page-px) 0",
      }}>
        <h2 className="caps tracked text-dimmer" style={{ fontSize: "9px", margin: 0, fontWeight: 400 }}>Series</h2>
        <span className="caps tracked text-dimmest" style={{ fontSize: "9px" }}>
          {SERIES.length.toString().padStart(2, "0")} collections
        </span>
      </div>

      {/* Rows */}
      <div ref={rowsWrapRef} style={{ marginTop: "1.5rem" }}>
        {SERIES.map((s, i) => {
          const n = String(i + 1).padStart(2, "0");
          return (
            <div
              key={s.id}
              ref={el => { rowRefs.current[i] = el; }}
              role="button"
              tabIndex={0}
              onClick={() => setActive(s)}
              onKeyDown={e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); setActive(s); } }}
              data-cursor
              data-cursor-label="OPEN"
              className="series-row"
              style={{ cursor: "none" }}
            >
              <div style={{ display: "flex", alignItems: "baseline", gap: "clamp(1rem, 3vw, 3rem)" }}>
                <span className="series-dim" style={{
                  fontSize: "9px", letterSpacing: "0.18em",
                  color: "var(--c-fg-3)", textTransform: "uppercase", minWidth: "2rem",
                }}>
                  {n}
                </span>
                <span style={{
                  fontSize: "clamp(1.2rem, 3.5vw, 3.2rem)",
                  fontWeight: 500, letterSpacing: "-0.01em", textTransform: "uppercase",
                }}>
                  {s.title}
                </span>
              </div>

              <div style={{ display: "flex", alignItems: "center", gap: "2rem" }}>
                <span className="series-dim caps tracked series-row-meta" style={{ fontSize: "9px", color: "var(--c-fg-3)" }}>
                  {s.photos.length} frames · {s.year}
                </span>
                <span className="series-arrow" style={{ fontSize: "1.2rem", lineHeight: 1 }}>→</span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Gallery overlay */}
      {active && (
        <FilmReelViewer
          frames={collectionToFrames(active)}
          startIndex={0}
          variant="rich"
          collectionTitle={active.title}
          onClose={() => setActive(null)}
        />
      )}
    </section>
  );
}
