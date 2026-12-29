// Story archive — newest first. The homepage shows only the latest 3.

export interface Story {
  slug:     string;
  n:        string;
  title:    string;
  location: string;
  year:     string;
  type:     string;
  src:      string;   // cover
  ratio:    "2/3" | "3/4" | "1/1" | "16/9" | "4/3";
  excerpt:  string;   // archive preview
  body:     string[]; // detail-page paragraphs
  images:   { src: string; alt: string }[]; // embedded images on the detail page
}

export const STORIES: Story[] = [
  {
    slug: "the-hour-before-dark",
    n: "001",
    title: "The Hour Before Dark",
    location: "Tampere, Finland",
    year: "2025",
    type: "Street",
    src: "/images/finland/finland-07.webp",
    ratio: "2/3",
    excerpt: "There is a short stretch before the street lamps come on when an ordinary road in Tampere looks like somewhere else.",
    body: [
      "In autumn and winter, Tampere gets about forty minutes between sunset and proper night. The sky stays orange at the edges while everything under it goes dim, and for a while the shop fronts on Hämeenkatu are brighter than the street. Puddles pick up whatever colour is left.",
      "People walk faster then. Some of it is the cold. Some of it, I think, is just wanting to be indoors before it's fully dark. Shoulders go up, eyes go down, and hardly anyone looks at the sky, which is a shame, because the sky is doing most of the work.",
      "The photograph at the top is from an evening like that. The crossing had just emptied and the whole street went orange at once: the houses, the trees, even the road markings. I pressed the shutter without really deciding to.",
      "That's how the pictures I like usually happen. I've been out long enough to get cold, I've stopped thinking about composition, and something lines up for a second. Most evenings I'm too slow. That evening I wasn't.",
    ],
    images: [
      { src: "/images/finland/finland-07.webp", alt: "An orange sunset over an empty crossing" },
      { src: "/images/finland/finland-02.webp", alt: "Low sun over a green meadow and forest" },
      { src: "/images/finland/finland-10.jpg", alt: "A birch-lined street in October, at dusk" },
    ],
  },
  {
    slug: "geometry-of-gaudi",
    n: "002",
    title: "Geometry of Gaudí",
    location: "Barcelona, Spain",
    year: "2025 – 26",
    type: "Architecture",
    src: "/images/spain/spain-29.webp",
    ratio: "3/4",
    excerpt: "Gaudí avoided straight lines wherever he could. Put one of his buildings on an ordinary street and the rest of the street starts to look stiff.",
    body: [
      "Gaudí avoided straight lines wherever he could. The front of Casa Batlló ripples, its balconies look like masks, and the roof is covered in scales. There's nothing wrong with the buildings on either side. They just look stiff next to it.",
      "The Sagrada Família does the same thing at a much bigger scale. The columns inside branch near the top like trees, and people have been building it since 1882. I'd been told to come at dawn, before the tour groups. What nobody mentioned is how odd it feels to stand in front of something that size. I wouldn't call it humbling. It was more that I lost track of how big I was.",
      "Through the lens I kept looking for the joins: the places where newer stone meets older stone, and somebody had to work out what Gaudí would have wanted. You can find them if you look closely. I ended up more interested in those than in the wide view.",
      "The Gothic Quarter was a relief after that. Narrow streets, worn stone, balconies barely wide enough to stand on, and a cathedral that goes straight up and means it. I spent a whole afternoon there and came out with seventeen frames I liked. For me that's a good day.",
    ],
    images: [
      { src: "/images/spain/spain-29.webp", alt: "The rippling front of Casa Batlló" },
      { src: "/images/spain/spain-03.jpg", alt: "The two gatehouses of Park Güell against the pines" },
      { src: "/images/spain/spain-33.webp", alt: "A painted dome, seen from directly below" },
      { src: "/images/spain/spain-30.webp", alt: "The spires of Barcelona Cathedral" },
    ],
  },
  {
    slug: "ice-season",
    n: "003",
    title: "Ice Season",
    location: "Tampere, Finland",
    year: "2025 – 26",
    type: "Landscape",
    src: "/images/finland/finland-13.webp",
    ratio: "4/3",
    excerpt: "By January the lake is solid and people just walk out onto it. It took me longer.",
    body: [
      "By January, Pyhäjärvi is solid. People here treat it as extra ground. They walk their dogs on it, ski across it, or drill a hole, sit down on a stool and fish. Nobody makes a thing of it.",
      "I did. I kept stopping to listen, and I followed a set of tracks somebody else had left, on the theory that if the ice held them it would hold me. I'm not sure that's how ice works. Every so often it lets out a long, low groan that seems to come from everywhere at once. I was told this is normal, and I decided to believe it.",
      "The light is the reason to go out there. The sun stays low all day, even at noon, so everything throws a long shadow, and the snow bounces the light back up from below. Trees and footprints look as if they're lit from two sides.",
      "I shot mostly in the late afternoon. The snow goes blue first, then pink for a while, then grey. By then the day's footprints had filled with shadow and drawn lines right across the lake. That's most of what the first photograph is. I only had to notice them.",
    ],
    images: [
      { src: "/images/finland/finland-13.webp", alt: "Footprints crossing a frozen lake at night" },
      { src: "/images/finland/finland-12.jpg", alt: "A snow-packed road running past a long white building" },
      { src: "/images/finland/finland-16.jpg", alt: "Snow-covered rocks on the shore of a frozen lake" },
      { src: "/images/finland/finland-15.jpg", alt: "Frosted grass with the sun coming through the pines" },
    ],
  },
];

export const getStory = (slug: string) => STORIES.find(s => s.slug === slug);
