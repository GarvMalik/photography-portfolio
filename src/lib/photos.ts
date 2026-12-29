export interface Photo {
  slug:   string;
  src:    string;
  ratio:  string;
  label:  string;
  type:   string;
  series: string;
  alt?:   string;
}

// Selected Work — newest first, in a clean, uniform 3-column grid (every tile cropped to the same
// aspect ratio for an even, gap-free layout).
export const PHOTOS: Photo[] = [
  { slug: "frame-10", src: "/images/tampere-snow/tampere-snow-01.webp", ratio: "3/2", label: "Lamplit Path", type: "Landscape", series: "Tampere", alt: "Street lamps glowing over a snow-covered forest path at night" },
  { slug: "frame-11", src: "/images/thin-ice/thin-ice-01.webp", ratio: "3/2", label: "Ashore", type: "Landscape", series: "Thin Ice", alt: "A turquoise rowing boat and a white one pulled ashore beside a frozen lake" },
  { slug: "frame-12", src: "/images/light-trails/light-trails-01.webp", ratio: "3/2", label: "Price per Litre", type: "Motion", series: "Light Trails", alt: "A petrol station sign smeared into waves of pink and orange light against a blue dusk" },
  { slug: "frame-01", src: "/images/finland/finland-04.jpg",   ratio: "4/3", label: "Tammerkoski", type: "Architecture", series: "Tampere",   alt: "Red-brick factory chimney rising over the Tammerkoski rapids" },
  { slug: "frame-02", src: "/images/best-of-all/best-09.jpg",  ratio: "3/4", label: "Northern Lights", type: "Landscape", series: "Nordic",    alt: "Northern lights over a dark treeline and distant city lights" },
  { slug: "frame-03", src: "/images/spain/spain-30.webp",       ratio: "3/4", label: "Barri Gòtic", type: "Architecture", series: "Barcelona", alt: "Gothic spires of the Barcelona Cathedral" },
  { slug: "frame-04", src: "/images/best-of-all/best-16.jpg",  ratio: "3/4", label: "On the Ridge", type: "Figure",       series: "Field",     alt: "A person in red on top of a grassy hill, arms raised" },
  { slug: "frame-05", src: "/images/spain/spain-40.jpg",       ratio: "4/3", label: "Montjuïc Dusk", type: "Landscape", series: "Barcelona", alt: "The Montjuïc palace and avenue at dusk" },
  { slug: "frame-06", src: "/images/best-of-all/best-14.jpg",  ratio: "3/4", label: "Hanami", type: "Nature",            series: "In Bloom",  alt: "Pink cherry blossom in full bloom" },
  { slug: "frame-07", src: "/images/best-of-all/best-22.jpg",  ratio: "4/3", label: "Both Banks", type: "Street",         series: "Tampere",   alt: "Crowds lining both banks of the river in Tampere" },
  { slug: "frame-08", src: "/images/best-of-all/best-21.jpg",  ratio: "4/3", label: "Across the Water", type: "Landscape", series: "Tampere",  alt: "An amusement park and its tower across the water at dusk" },
  { slug: "frame-09", src: "/images/spain/spain-29.webp",       ratio: "3/4", label: "Casa Batlló", type: "Architecture",  series: "Barcelona", alt: "The undulating Modernisme facade of Casa Batlló" },
];
