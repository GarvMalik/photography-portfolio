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
      { src: "/images/tampere-snow/tampere-snow-07.webp", ratio: "4/3", alt: "A red-brick mill and its chimney in low winter sun" },
      { src: "/images/tampere-snow/tampere-snow-08.webp", ratio: "3/2", alt: "A water tower with red warning lights above snow-covered cars" },
      { src: "/images/tampere-snow/tampere-snow-10.webp", ratio: "3/2", alt: "A leaning birch at the snowy edge of a frozen lake" },
      { src: "/images/tampere-snow/tampere-snow-11.webp", ratio: "3/2", alt: "Figures blurred by a long exposure around a campfire in the snow" },
      { src: "/images/tampere-snow/tampere-snow-12.webp", ratio: "3/4", alt: "A yellow apartment block half in winter sun" },
      { src: "/images/tampere-snow/tampere-snow-13.webp", ratio: "3/2", alt: "A bright orange apartment building against a grey-blue sky" },
      { src: "/images/tampere-snow/tampere-snow-14.webp", ratio: "3/2", alt: "Street lights strung between buildings under a blue sky" },
      { src: "/images/tampere-snow/tampere-snow-15.webp", ratio: "3/2", alt: "A black Tampere taxi passing on a slushy road under a white sky" },
      { src: "/images/tampere-snow/tampere-snow-16.webp", ratio: "3/2", alt: "A red slide and swings in a snowy yard between tall pines" },
      { src: "/images/tampere-snow/tampere-snow-18.webp", ratio: "2/3", alt: "A cleared path between a red-brick apartment block and a snow-laden spruce" },
      { src: "/images/tampere-snow/tampere-snow-20.webp", ratio: "3/2", alt: "Snow-covered branches lit from behind above a dark path" },
      { src: "/images/tampere-snow/tampere-snow-21.webp", ratio: "3/2", alt: "A red utility hut covered in graffiti on a snowy lot" },
      { src: "/images/tampere-snow/tampere-snow-23.webp", ratio: "3/2", alt: "A wide snowy junction below a pale apartment block" },
      { src: "/images/tampere-snow/tampere-snow-24.webp", ratio: "3/2", alt: "A white path running between walls of snow-covered spruce" },
      { src: "/images/tampere-snow/tampere-snow-27.webp", ratio: "3/2", alt: "Logs burning in a round metal fire pit in the snow" },
      { src: "/images/tampere-snow/tampere-snow-28.webp", ratio: "3/2", alt: "Food grilling over an open fire as friends stand around it" },
      { src: "/images/tampere-snow/tampere-snow-29.webp", ratio: "3/2", alt: "Friends around a fire beside a frozen lake at night" },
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
      { src: "/images/thin-ice/thin-ice-07.webp", ratio: "3/2", alt: "Sunlight reflected on ice behind lakeside trees" },
      { src: "/images/thin-ice/thin-ice-08.webp", ratio: "3/2", alt: "A half-frozen bay edged with reeds and pines" },
      { src: "/images/thin-ice/thin-ice-09.webp", ratio: "3/2", alt: "A small red cabin across a grey frozen lake" },
      { src: "/images/thin-ice/thin-ice-10.webp", ratio: "3/2", alt: "A lone pine above snow-covered boats and red undergrowth" },
      { src: "/images/thin-ice/thin-ice-11.webp", ratio: "3/2", alt: "Wind-rippled blue water ringed by dark forest" },
      { src: "/images/thin-ice/thin-ice-12.webp", ratio: "3/2", alt: "A grey lake framed by birch and pine branches" },
      { src: "/images/thin-ice/thin-ice-14.webp", ratio: "3/2", alt: "Golden light falling across a dark forest path between pines" },
      { src: "/images/thin-ice/thin-ice-15.webp", ratio: "3/2", alt: "A frozen lake seen through a screen of dark trunks" },
      { src: "/images/thin-ice/thin-ice-17.webp", ratio: "3/2", alt: "Bare trees standing in flooded marsh at the edge of a lake" },
    ],
  },
  {
    id: "christmas-market",
    title: "Christmas Market",
    country: "Finland",
    year: "2026",
    photos: [
      { src: "/images/tampere-snow/tampere-snow-04.webp", ratio: "3/2", alt: "The red entrance gate of the Tampere Christmas market at night" },
      { src: "/images/tampere-snow/tampere-snow-05.webp", ratio: "3/2", alt: "A lit yellow bell tower behind a garlanded market stall" },
      { src: "/images/tampere-snow/tampere-snow-06.webp", ratio: "2/3", alt: "Hand-dipped candles hanging above a Christmas market stall" },
      { src: "/images/christmas-market/christmas-market-01.webp", ratio: "3/2", alt: "Two people working glass at a glowing furnace" },
      { src: "/images/christmas-market/christmas-market-03.webp", ratio: "2/3", alt: "Jars of honey stacked under warm lamps and spruce branches" },
      { src: "/images/christmas-market/christmas-market-02.webp", ratio: "2/3", alt: "Painted wooden name signs and carved animals on a market stall" },
      { src: "/images/christmas-market/christmas-market-04.webp", ratio: "2/3", alt: "Strings of lights rising towards a clock tower above the crowd" },
    ],
  },
  {
    id: "clear-day",
    title: "One Clear Day",
    country: "Finland",
    year: "2026",
    photos: [
      { src: "/images/clear-day/clear-day-19.webp", ratio: "3/2", alt: "A shaft of sunlight falling between concrete columns under a bridge" },
      { src: "/images/clear-day/clear-day-20.webp", ratio: "3/2", alt: "Clumps of snow resting on a green pine shrub" },
      { src: "/images/clear-day/clear-day-06.webp", ratio: "2/3", alt: "Snow mounds in front of dark woods, the city on the horizon" },
      { src: "/images/clear-day/clear-day-14.webp", ratio: "16/9", alt: "A quiet residential street of timber and brick houses in winter sun" },
      { src: "/images/clear-day/clear-day-13.webp", ratio: "2/3", alt: "A red and orange house behind a bare tree on a snowy slope" },
      { src: "/images/clear-day/clear-day-12.webp", ratio: "3/2", alt: "A white tram beside the photographer's long shadow" },
      { src: "/images/clear-day/clear-day-16.webp", ratio: "3/2", alt: "A lime-green Prisma supermarket across a frosty road" },
      { src: "/images/clear-day/clear-day-15.webp", ratio: "2/3", alt: "Hesburger flags flying over a snowy path" },
      { src: "/images/clear-day/clear-day-17.webp", ratio: "2/3", alt: "A row of green electric scooters parked on ice" },
      { src: "/images/clear-day/clear-day-18.webp", ratio: "2/3", alt: "Parked cars and a line of spruces under a huge turquoise sky" },
      { src: "/images/clear-day/clear-day-01.webp", ratio: "3/2", alt: "A pale moon over miles of forest in low sun" },
      { src: "/images/clear-day/clear-day-07.webp", ratio: "2/3", alt: "A distant tram approaching along a snowy railing" },
    ],
  },
  {
    id: "grey-sunday",
    title: "Grey Sunday",
    country: "Finland",
    year: "2026",
    photos: [
      { src: "/images/grey-sunday/grey-sunday-02.webp", ratio: "3/2", alt: "A yellow crossing warning sign beside a pylon and a snowy track in fog" },
      { src: "/images/grey-sunday/grey-sunday-01.webp", ratio: "3/2", alt: "A snowman standing in front of empty swings" },
      { src: "/images/grey-sunday/grey-sunday-04.webp", ratio: "2/3", alt: "Upturned boats under snow below a pine branch" },
      { src: "/images/grey-sunday/grey-sunday-07.webp", ratio: "3/2", alt: "Red pine trunks rising from a snowy forest floor" },
      { src: "/images/grey-sunday/grey-sunday-09.webp", ratio: "3/2", alt: "The blue wall of an IKEA store behind a snowbank" },
      { src: "/images/grey-sunday/grey-sunday-05.webp", ratio: "3/2", alt: "Dry reeds in front of a snow-covered boat and a white field" },
      { src: "/images/grey-sunday/grey-sunday-08.webp", ratio: "3/2", alt: "IKEA flags in yellow, blue and pink against a grey sky" },
      { src: "/images/grey-sunday/grey-sunday-10.webp", ratio: "3/2", alt: "An IKEA sign on a tall mast fading into fog" },
    ],
  },
  {
    id: "barcelona",
    title: "Barcelona",
    country: "Catalonia, Spain",
    year: "2025 – 26",
    photos: [
      { src: "/images/spain/spain-01.jpg", ratio: "4/3", alt: "A street musician playing guitar on a park bench" },
      { src: "/images/spain/spain-03.jpg", ratio: "3/4", alt: "The two gatehouses of Park Güell against the pines" },
      { src: "/images/spain/spain-06.webp", ratio: "3/4", alt: "A Park Güell gatehouse with the city and the sea behind it" },
      { src: "/images/spain/spain-07.jpg", ratio: "3/4", alt: "A display of old photographs of Barcelona" },
      { src: "/images/spain/spain-08.jpg", ratio: "3/4", alt: "An old street map of Barcelona" },
      { src: "/images/spain/spain-09.webp", ratio: "3/4", alt: "A pink house behind pines in late sun" },
      { src: "/images/spain/spain-10.webp", ratio: "4/3", alt: "A path along a rocky breakwater" },
      { src: "/images/spain/spain-11.webp", ratio: "4/3", alt: "A motorway junction under streaked cloud" },
      { src: "/images/spain/spain-12.webp", ratio: "3/4", alt: "A sand sculpture on the beach at Christmas, under strings of lights" },
      { src: "/images/spain/spain-14.webp", ratio: "4/3", alt: "A villa on a headland above green water" },
      { src: "/images/spain/spain-16.webp", ratio: "3/4", alt: "Two people on dark rocks in front of a bright sea" },
      { src: "/images/spain/spain-19.webp", ratio: "3/4", alt: "A sandy cove below orange rock" },
      { src: "/images/spain/spain-22.webp", ratio: "3/4", alt: "An old street at night with one car in it" },
      { src: "/images/spain/spain-24.jpg", ratio: "3/4", alt: "Boats in a harbour at night" },
      { src: "/images/spain/spain-28.jpg", ratio: "3/4", alt: "A church door with a garland around it" },
      { src: "/images/spain/spain-29.webp", ratio: "3/4", alt: "The rippling front of Casa Batlló" },
      { src: "/images/spain/spain-30.jpg", ratio: "3/4", alt: "Barcelona Cathedral with a crowd of umbrellas at the door" },
      { src: "/images/spain/spain-33.webp", ratio: "3/4", alt: "A painted dome, seen from directly below" },
      { src: "/images/spain/spain-34.jpg", ratio: "3/4", alt: "The Columbus column from below" },
      { src: "/images/spain/spain-38.webp", ratio: "4/3", alt: "Three stone crosses on a rubble mound" },
      { src: "/images/spain/spain-40.jpg", ratio: "4/3", alt: "The palace at Montjuïc just before the lights come on" },
      { src: "/images/spain/spain-43.webp", ratio: "4/3", alt: "Red cloud over the harbour at sunset" },
      { src: "/images/spain/spain-44.webp", ratio: "4/3", alt: "Palm trees in silhouette after sunset" },
    ],
  },
  {
    id: "finland",
    title: "Finland",
    country: "Tampere",
    year: "2025 – present",
    photos: [
      { src: "/images/finland/finland-01.webp", ratio: "3/4", alt: "A car park with a lake behind it, in summer" },
      { src: "/images/finland/finland-02.webp", ratio: "4/3", alt: "Low sun over a green meadow and forest" },
      { src: "/images/finland/finland-03.webp", ratio: "3/4", alt: "A red-brick restaurant on a cobbled street" },
      { src: "/images/finland/finland-04.jpg", ratio: "3/4", alt: "A brick factory chimney beside the Tammerkoski rapids" },
      { src: "/images/finland/finland-06.webp", ratio: "16/9", alt: "Old concrete pillars and a pier on the lake" },
      { src: "/images/finland/finland-07.webp", ratio: "2/3", alt: "An orange sunset over an empty crossing" },
      { src: "/images/finland/finland-08.webp", ratio: "4/3", alt: "Green northern lights above a lamplit footpath" },
      { src: "/images/finland/finland-09.webp", ratio: "4/3", alt: "Orange maples and a green scooter in a car park" },
      { src: "/images/finland/finland-10.jpg", ratio: "3/4", alt: "A birch-lined street in October, at dusk" },
      { src: "/images/finland/finland-11.jpg", ratio: "4/3", alt: "A birch white with frost against blue sky" },
      { src: "/images/finland/finland-12.jpg", ratio: "4/3", alt: "A snow-packed road running past a long white building" },
      { src: "/images/finland/finland-13.webp", ratio: "4/3", alt: "Footprints crossing a frozen lake at night" },
      { src: "/images/finland/finland-14.webp", ratio: "4/3", alt: "Pink light on frosted trees above the rooftops" },
      { src: "/images/finland/finland-15.jpg", ratio: "3/4", alt: "Frosted grass with the sun coming through the pines" },
      { src: "/images/finland/finland-16.jpg", ratio: "3/4", alt: "Snow-covered rocks on the shore of a frozen lake" },
      { src: "/images/finland/finland-17.webp", ratio: "3/4", alt: "A red-roofed house among pines and ivy" },
      { src: "/images/finland/finland-18.webp", ratio: "4/3", alt: "A green field under a clear summer sky" },
      { src: "/images/finland/finland-19.webp", ratio: "3/4", alt: "Rowing boats pulled up under the trees, sun on the water" },
    ],
  },
  {
    id: "india",
    title: "India",
    country: "The Himalaya",
    year: "2022 – 23",
    photos: [
      { src: "/images/india/india-04.jpg", ratio: "4/3", alt: "A bare rock peak above a field of broken stone" },
      { src: "/images/india/india-02.jpg", ratio: "4/3", alt: "A dry valley floor with snow peaks at the far end" },
      { src: "/images/india/india-03.webp", ratio: "4/3", alt: "Snow-dusted ridges above dark forest" },
      { src: "/images/india/india-01.webp", ratio: "4/3", alt: "Tall trees against blue sky, seen from the ground" },
      { src: "/images/india/india-09.jpg", ratio: "4/3", alt: "One tall trunk and its crown, seen from the ground" },
      { src: "/images/india/india-10.webp", ratio: "4/3", alt: "Red bougainvillea climbing against a cloudy sky" },
      { src: "/images/india/india-05.webp", ratio: "4/3", alt: "A bronze figure in the hall of an old house, under chandeliers" },
      { src: "/images/india/india-07.jpg", ratio: "4/3", alt: "A single sunflower" },
      { src: "/images/india/india-11.webp", ratio: "4/3", alt: "A single street lamp against a black sky" },
      { src: "/images/india/india-12.webp", ratio: "4/3", alt: "Brake lights on a mountain road lined with trees" },
      { src: "/images/india/india-13.webp", ratio: "4/3", alt: "A van blurring past a line of traffic at dusk" },
    ],
  },
  {
    id: "bml",
    title: "BML Munjal",
    country: "Gurgaon, India",
    year: "2020–24",
    photos: [
      { src: "/images/bml-life/bml-11.jpg", ratio: "3/4", alt: "Three friends under a tree on campus at night" },
      { src: "/images/bml-life/bml-13.jpg", ratio: "4/3", alt: "Four friends on a rooftop in black and white" },
      { src: "/images/bml-life/bml-05.jpg", ratio: "3/4", alt: "Two friends clowning for the camera" },
      { src: "/images/bml-life/bml-02.jpg", ratio: "3/4", alt: "Arms up under a wide campus sky" },
      { src: "/images/bml-life/bml-01.jpg", ratio: "3/4", alt: "A friend looking up beside a chain-link fence" },
      { src: "/images/bml-life/bml-08.jpg", ratio: "3/4", alt: "A Monopoly board under a glass lamp" },
      { src: "/images/bml-life/bml-12.jpg", ratio: "3/4", alt: "A wooden table covered in doodles" },
      { src: "/images/bml-life/bml-09.jpg", ratio: "4/3", alt: "A desk with a laptop, a plant and one red light" },
      { src: "/images/bml-life/bml-04.jpg", ratio: "3/4", alt: "Friends piled into the corner of a red-lit room" },
      { src: "/images/bml-life/bml-07.jpg", ratio: "3/4", alt: "The back of a printed hoodie on a rooftop at night" },
      { src: "/images/bml-life/bml-10.jpg", ratio: "3/4", alt: "Three friends blurred in yellow light" },
    ],
  },
];

const TAGS: Record<string, string[]> = {
  "tampere-snow": ["Winter", "City", "Night"],
  "thin-ice": ["Lakes", "Forest", "Low sun"],
  "christmas-market": ["Evening", "Stalls", "Light"],
  "clear-day": ["Trams", "Suburbs", "Blue sky"],
  "grey-sunday": ["Fog", "Boats", "Roadside"],
  barcelona: ["Gaudí", "Gothic", "Coast"],
  finland:   ["Tampere", "Seasons", "Lakes"],
  india: ["Mountains", "Forest", "Roads"],
  bml:       ["People", "Campus", "Friends"],
};

const DESCRIPTIONS: Record<string, string> = {
  "tampere-snow": "Winter in the city I live in. The tram to Hervanta, a playground with nobody in it, friends around a fire by the frozen lake, and a path through the trees that the street lamps keep bright all evening.",
  "thin-ice": "Finnish lakes in the weeks they started to freeze. The boats were already out of the water, one birch had come down and frozen in place, and the sun barely made it over the trees.",
  "christmas-market": "One evening at the market in Tampere: a glassblower's furnace, jars of honey stacked under the lamps, and lights strung up towards the clock tower.",
  "clear-day": "Thursday 26 November. It starts on a hill above the forest, follows the tram line, and takes in a row of scooters outside a supermarket. The sky stayed blue the whole time.",
  "grey-sunday": "20 December. Fog, no sun, and hardly anyone about. The brightest things I found were a warning sign, a red boat and the flags outside IKEA.",
  barcelona: "Christmas and New Year in Catalonia. Gaudí's rooftops and the Gothic cathedral in Barcelona, along with the coast further south, its palms and harbours at sunset.",
  finland:   "Tampere through the year. Green fields in summer, orange trees in October, northern lights over a footpath, and by February a lake you can walk across.",
  india: "Mountains, mostly. Snow on the ridges, trees so tall you have to lean back to see the top, and a long line of brake lights on the road between them.",
  bml:       "Four years at BML Munjal University, seen through the people I spent them with. These are snapshots more than photographs: red rooms, rooftops, board games and a lot of blur.",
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
            Collections · {COLLECTIONS.length.toString().padStart(2, "0")}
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
