"use client";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { FilmReelViewer } from "@/components/FilmReelViewer";
import { OpenTransition } from "@/components/ui/OpenTransition";
import { collectionToFrames, type Collection } from "@/lib/reel";

const MAT = "#FDFCFA";

gsap.registerPlugin(ScrollTrigger);

const COLLECTIONS: Collection[] = [
  {
    id: "tampere-snow",
    title: "Tampere in Snow",
    country: "Finland",
    year: "2026",
    photos: [
      { src: "/images/tampere-snow/tampere-snow-02.webp", ratio: "3/2", alt: "A red Tampere tram bound for Hervanta beside a snowy path" },
      { src: "/images/tampere-snow/tampere-snow-01.webp", ratio: "3/2", alt: "Street lamps glowing over a snow-covered forest path at night" },
      { src: "/images/tampere-snow/tampere-snow-03.webp", ratio: "2/3", alt: "A snow-covered bicycle in front of blurred city lights" },
      { src: "/images/tampere-snow/tampere-snow-04.webp", ratio: "3/2", alt: "The red entrance gate of the Tampere Christmas market at night" },
      { src: "/images/tampere-snow/tampere-snow-05.webp", ratio: "3/2", alt: "A lit yellow bell tower behind a garlanded market stall" },
      { src: "/images/tampere-snow/tampere-snow-06.webp", ratio: "2/3", alt: "Hand-dipped candles hanging above a Christmas market stall" },
      { src: "/images/tampere-snow/tampere-snow-07.webp", ratio: "4/3", alt: "A red-brick mill and its chimney in low winter sun" },
      { src: "/images/tampere-snow/tampere-snow-08.webp", ratio: "3/2", alt: "A water tower with red warning lights above snow-covered cars" },
      { src: "/images/tampere-snow/tampere-snow-09.webp", ratio: "2/3", alt: "Footprints leading down a white path between tall spruces" },
      { src: "/images/tampere-snow/tampere-snow-10.webp", ratio: "3/2", alt: "A leaning birch at the snowy edge of a frozen lake" },
      { src: "/images/tampere-snow/tampere-snow-11.webp", ratio: "3/2", alt: "Figures blurred by a long exposure around a campfire in the snow" },
      { src: "/images/tampere-snow/tampere-snow-12.webp", ratio: "3/4", alt: "A yellow apartment block half in winter sun" },
      { src: "/images/tampere-snow/tampere-snow-13.webp", ratio: "3/2", alt: "A bright orange apartment building against a grey-blue sky" },
      { src: "/images/tampere-snow/tampere-snow-14.webp", ratio: "3/2", alt: "Street lights strung between buildings under a blue sky" },
    ],
  },
  {
    id: "thin-ice",
    title: "Thin Ice",
    country: "Finland",
    year: "2026",
    photos: [
      { src: "/images/thin-ice/thin-ice-03.webp", ratio: "3/2", alt: "The sun bursting through bare trees over a frozen lake" },
      { src: "/images/thin-ice/thin-ice-01.webp", ratio: "3/2", alt: "A turquoise rowing boat and a white one pulled ashore beside a frozen lake" },
      { src: "/images/thin-ice/thin-ice-02.webp", ratio: "3/2", alt: "Lights on the far shore of a frozen lake at night" },
      { src: "/images/thin-ice/thin-ice-04.webp", ratio: "3/2", alt: "A single pine silhouetted against golden ice" },
      { src: "/images/thin-ice/thin-ice-05.webp", ratio: "3/2", alt: "A fallen birch locked into dark lake ice" },
      { src: "/images/thin-ice/thin-ice-06.webp", ratio: "3/2", alt: "A fallen birch reaching over the ice, seen between trunks" },
      { src: "/images/thin-ice/thin-ice-07.webp", ratio: "3/2", alt: "Sunlight reflected on ice behind lakeside trees" },
      { src: "/images/thin-ice/thin-ice-08.webp", ratio: "3/2", alt: "A half-frozen bay edged with reeds and pines" },
      { src: "/images/thin-ice/thin-ice-09.webp", ratio: "3/2", alt: "A small red cabin across a grey frozen lake" },
      { src: "/images/thin-ice/thin-ice-10.webp", ratio: "3/2", alt: "A lone pine above snow-covered boats and red undergrowth" },
    ],
  },
  {
    id: "barcelona",
    title: "Barcelona",
    country: "Spain",
    year: "2025",
    photos: [
      { src: "/images/spain/spain-01.jpg",  ratio: "4/3"  }, // city from above
      { src: "/images/spain/spain-03.jpg",  ratio: "3/4"  }, // Park Güell
       { src: "/images/spain/spain-06.webp",  ratio: "3/4"  }, // sunset over water
       { src: "/images/spain/spain-07.jpg",  ratio: "3/4"  }, // old city photos
       { src: "/images/spain/spain-08.jpg",  ratio: "3/4"  }, // city old map
      { src: "/images/spain/spain-09.webp",  ratio: "3/4"  }, // sunset over water
       { src: "/images/spain/spain-10.webp",  ratio: "4/3"  }, // sunset over water
      { src: "/images/spain/spain-11.webp",  ratio: "4/3"  }, // sunset over water
       { src: "/images/spain/spain-12.webp",  ratio: "3/4"  }, // sunset over water
      { src: "/images/spain/spain-14.webp",  ratio: "4/3"  }, // beach + cliffs
      { src: "/images/spain/spain-16.webp",  ratio: "3/4"  }, // sunset over water
        { src: "/images/spain/spain-19.webp",  ratio: "3/4"  }, // sunset over water
        { src: "/images/spain/spain-22.webp",  ratio: "3/4"  }, // sunset over water
        { src: "/images/spain/spain-24.jpg",  ratio: "3/4"  }, // harbour at night
        { src: "/images/spain/spain-28.jpg",  ratio: "3/4"  }, // Gothic portal
      { src: "/images/spain/spain-29.webp",  ratio: "3/4"  }, // Casa Batlló
      { src: "/images/spain/spain-30.jpg",  ratio: "3/4"  }, // Cathedral
      { src: "/images/spain/spain-33.webp",  ratio: "3/4"  }, // ornate dome
      { src: "/images/spain/spain-34.jpg",  ratio: "3/4"  }, // Plaça Reial lamp
      { src: "/images/spain/spain-38.webp",  ratio: "4/3"  }, // Montjuïc palace lit
      { src: "/images/spain/spain-40.jpg",  ratio: "4/3"  }, // palm sunset
      { src: "/images/spain/spain-43.webp",  ratio: "4/3"  }, // sunset over water
      { src: "/images/spain/spain-44.webp",  ratio: "4/3"  }, // sunset over water
    ],
  },
  {
    id: "finland",
    title: "Finland",
    country: "Suomi",
    year: "2025 – present",
    photos: [
      { src: "/images/finland/finland-01.webp", ratio: "3/4"  },
      { src: "/images/finland/finland-02.webp", ratio: "4/3"  },
      { src: "/images/finland/finland-03.webp", ratio: "3/4"  },
      { src: "/images/finland/finland-04.jpg", ratio: "3/4"  },
      { src: "/images/finland/finland-06.webp", ratio: "16/9" },
      { src: "/images/finland/finland-07.webp", ratio: "2/3"  },
      { src: "/images/finland/finland-08.webp", ratio: "4/3"  },
      { src: "/images/finland/finland-09.webp", ratio: "4/3"  },
      { src: "/images/finland/finland-10.jpg", ratio: "3/4"  },
      { src: "/images/finland/finland-11.jpg", ratio: "4/3"  },
      { src: "/images/finland/finland-12.jpg", ratio: "4/3"  },
      { src: "/images/finland/finland-13.webp", ratio: "4/3"  },
      { src: "/images/finland/finland-14.webp", ratio: "4/3"  },
      { src: "/images/finland/finland-15.jpg", ratio: "3/4"  },
      { src: "/images/finland/finland-16.jpg", ratio: "3/4"  },
      { src: "/images/finland/finland-17.webp", ratio: "3/4"  },
      { src: "/images/finland/finland-18.webp", ratio: "4/3"  },
      { src: "/images/finland/finland-19.webp", ratio: "3/4"  },
    ],
  },
  {
    id: "india",
    title: "India",
    country: "Himachal Pradesh",
    year: "2023",
    photos: [
      { src: "/images/india/india-04.jpg", ratio: "4/3"  }, // mountain ridge
      { src: "/images/india/india-02.jpg", ratio: "4/3"  }, // barren valley
      { src: "/images/india/india-03.webp", ratio: "4/3"  }, // rock crag
      { src: "/images/india/india-08.webp", ratio: "2/3"  }, // hill town + snow peaks
      { src: "/images/india/india-01.webp", ratio: "4/3"  }, // green hills
      { src: "/images/india/india-09.jpg", ratio: "4/3"  }, // deodar forest
      { src: "/images/india/india-10.webp", ratio: "4/3"  }, // forested valley
      { src: "/images/india/india-05.webp", ratio: "4/3"  }, // heritage interior
      { src: "/images/india/india-07.jpg", ratio: "4/3"  }, // sunflower
      { src: "/images/india/india-11.webp", ratio: "4/3"  }, // full moon
      { src: "/images/india/india-12.webp", ratio: "4/3"  }, // night road
      { src: "/images/india/india-13.webp", ratio: "4/3"  }, // night travel
    ],
  },
  {
    id: "bml",
    title: "BML Munjal",
    country: "Gurgaon, India",
    year: "2020–24",
    photos: [
      { src: "/images/bml-life/bml-11.jpg", ratio: "3/4"  },
      { src: "/images/bml-life/bml-13.jpg", ratio: "4/3"  },
      { src: "/images/bml-life/bml-05.jpg", ratio: "3/4"  },
      { src: "/images/bml-life/bml-02.jpg", ratio: "3/4"  },
      { src: "/images/bml-life/bml-01.jpg", ratio: "3/4"  },
      { src: "/images/bml-life/bml-08.jpg", ratio: "3/4"  },
      { src: "/images/bml-life/bml-12.jpg", ratio: "3/4"  },
      { src: "/images/bml-life/bml-09.jpg", ratio: "4/3"  },
      { src: "/images/bml-life/bml-04.jpg", ratio: "3/4"  },
      { src: "/images/bml-life/bml-07.jpg", ratio: "3/4"  },
      // { src: "/images/bml-life/bml-03.jpg", ratio: "3/4"  },
      { src: "/images/bml-life/bml-10.jpg", ratio: "3/4"  },
    ],
  },
];

const TAGS: Record<string, string[]> = {
  "tampere-snow": ["Winter", "City", "Night"],
  "thin-ice": ["Lakes", "Forest", "Low sun"],
  barcelona: ["Gaudí", "Gothic", "Coast"],
  finland:   ["Tampere", "Seasons", "Lakes"],
  india: ["Mountains", "Forest", "Altitude"],
  bml:       ["People", "Campus", "Friends"],
};

const DESCRIPTIONS: Record<string, string> = {
  "tampere-snow": "Trams running out to Hervanta, the Christmas market lit against a black sky, and a forest path that stays bright long after the sun has gone.",
  "thin-ice": "Lakes on the edge of freezing. Boats already pulled ashore, a birch locked in where it fell, and a sun that barely clears the treeline before it leaves again.",
  barcelona: "The city never stops moving. Gaudí's bones bent into the skyline, the Gothic quarter folding in on itself, and the harbour going gold every evening while strangers walked through it like they owned the light.",
  finland:   "One city, every season. Tampere sits on the rapids between two lakes — green and loud in autumn, white and silent by January. You begin to understand why the Finns don't need to speak. The light here is low, long, and patient.",
  india: "The air thins and the noise drops away. Deodar forests, snow on the far peaks, a town stacked up a hillside. You drive through the night to get there and the mountains don't even notice you arrived.",
  bml:       "Four years at BML Munjal. The people more than the place — the late nights, the noise, the in-jokes you can't explain to anyone who wasn't there. Less composed than the rest of this, and that's the point.",
};

export function TripsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const headRef    = useRef<HTMLDivElement>(null);
  const cardRefs   = useRef<(HTMLDivElement | null)[]>([]);
  const frameRefs  = useRef<(HTMLDivElement | null)[]>([]);

  const [activeCollection, setActiveCollection] = useState<Collection | null>(null);
  const [pending, setPending] = useState<{ origin: { x: number; y: number }; col: Collection } | null>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
    gsap.fromTo(headRef.current,
      { opacity: 0, y: 16 },
      { opacity: 1, y: 0, duration: 0.9, ease: "power3.out",
        scrollTrigger: { trigger: sectionRef.current, start: "top 78%" } }
    );
    cardRefs.current.forEach((card, i) => {
      gsap.fromTo(card,
        { opacity: 0, y: 40 },
        { opacity: 1, y: 0, duration: 1.0, delay: i * 0.12, ease: "power4.out",
          scrollTrigger: { trigger: sectionRef.current, start: "top 72%" } }
      );
    });
    });
    return () => ctx.revert();
  }, []);

  // Phase 1 — press the framed print, then begin the staged transition
  const openFrom = (e: { clientX: number; clientY: number }, col: Collection, i: number) => {
    const fr = frameRefs.current[i];
    if (fr) gsap.to(fr, { scale: 0.985, duration: 0.14, ease: "power2.out" });
    setPending({ origin: { x: e.clientX, y: e.clientY }, col });
  };
  const openFromKey = (col: Collection, i: number) => {
    const r = frameRefs.current[i]?.getBoundingClientRect();
    openFrom({ clientX: r ? r.left + r.width / 2 : innerWidth / 2, clientY: r ? r.top + r.height / 2 : innerHeight / 2 }, col, i);
  };
  const closeViewer = () => {
    setActiveCollection(null);
    frameRefs.current.forEach(el => el && gsap.set(el, { clearProps: "transform" }));
  };

  return (
    <>
      <section id="dispatches" ref={sectionRef} style={{
        borderTop: "0.5px solid var(--c-border)",
        padding: "clamp(3rem, 8vw, 7rem) var(--page-px)",
      }}>
        {/* Header */}
        <div ref={headRef} style={{
          display: "flex", justifyContent: "space-between", alignItems: "baseline",
          marginBottom: "clamp(2rem, 5vw, 4rem)",
          borderBottom: "0.5px solid var(--c-border)", paddingBottom: "1.25rem",
        }}>
          <h2 style={{
            margin: 0,
            fontSize: "clamp(1.8rem, 4vw, 3.5rem)", fontWeight: 500,
            letterSpacing: "-0.02em", textTransform: "uppercase", color: "var(--c-fg)",
          }}>
            Dispatches
          </h2>
          <span className="caps tracked text-dimmest" style={{ fontSize: "9px" }}>
            Locations · {COLLECTIONS.length.toString().padStart(2, "0")}
          </span>
        </div>

        {/* Cards — framed prints */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, max(300px, 30%)), 1fr))",
          gap: "clamp(18px, 2.6vw, 40px)",
        }}>
          {COLLECTIONS.map((col, i) => (
            <div key={col.id} ref={el => { cardRefs.current[i] = el; }}>
              {/* The framed print (museum mat) */}
              <div
                ref={el => { frameRefs.current[i] = el; }}
                className="art-frame"
                onClick={e => openFrom(e, col, i)}
                onKeyDown={e => {
                  if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openFromKey(col, i); }
                }}
                role="button"
                tabIndex={0}
                aria-label={`${col.title} collection, ${col.photos.length} frames. Open`}
                data-cursor
                data-cursor-label="OPEN"
                style={{
                  background: MAT, borderRadius: "3px", cursor: "none",
                  padding: "7% 7% 0", willChange: "transform",
                }}
              >
                <div style={{ position: "relative", aspectRatio: "4 / 3", overflow: "hidden", background: "#e9e6df" }}>
                  <Image src={col.photos[0].src as string} alt={col.photos[0].alt ?? col.title} fill
                         sizes="(max-width: 700px) 86vw, (max-width: 1040px) 43vw, 28vw"
                         style={{ objectFit: "cover" }} />
                </div>
                {/* Placard on the bottom mat */}
                <div style={{ padding: "7% 4% 9%", textAlign: "center" }}>
                  <div style={{
                    fontSize: "clamp(0.95rem, 1.6vw, 1.3rem)", fontWeight: 500,
                    letterSpacing: "0.02em", textTransform: "uppercase", color: "rgba(18,16,12,0.9)",
                  }}>
                    {col.title}
                  </div>
                  <div style={{
                    fontSize: "8px", letterSpacing: "0.26em", textTransform: "uppercase",
                    color: "rgba(18,16,12,0.5)", marginTop: "7px",
                  }}>
                    {col.country} · {col.year} · {col.photos.length} frames
                  </div>
                </div>
              </div>

              {/* Narrative below the frame */}
              <div style={{ padding: "1.1rem 0.25rem 0" }}>
                <div style={{ display: "flex", gap: "8px", marginBottom: "0.7rem", flexWrap: "wrap" }}>
                  {TAGS[col.id].map(tag => (
                    <span key={tag} style={{
                      fontSize: "8px", letterSpacing: "0.18em", textTransform: "uppercase",
                      color: "var(--c-fg-3)", border: "0.5px solid var(--c-border)", padding: "3px 8px",
                    }}>
                      {tag}
                    </span>
                  ))}
                </div>
                <p style={{
                  margin: 0, fontSize: "clamp(11px, 1.2vw, 13px)",
                  lineHeight: 1.7, color: "var(--c-fg-2)", fontStyle: "italic",
                }}>
                  {DESCRIPTIONS[col.id]}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Staged opening transition → then the reel emerges from the dark */}
      {pending && (
        <OpenTransition
          origin={pending.origin}
          onReveal={() => setActiveCollection(pending.col)}
          onDone={() => setPending(null)}
        />
      )}

      {/* Film-reel viewer — rich metadata (location · date · caption) */}
      {activeCollection && (
        <FilmReelViewer
          frames={collectionToFrames(activeCollection)}
          startIndex={0}
          variant="rich"
          collectionTitle={activeCollection.title}
          onClose={closeViewer}
        />
      )}
    </>
  );
}
