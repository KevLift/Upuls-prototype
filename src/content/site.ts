export const brand = {
  name: "Upul’s International",
  country: "Sri Lanka",
  experience: "Three decades of craftsmanship",
  // Supply only owner-verified information here.
  masterName: null as string | null,
  phone: null as string | null,
  email: null as string | null,
  address: null as string | null,
  openingHours: null as string | null,
  mapUrl: null as string | null,
  socialLinks: [] as { label: string; url: string }[],
};

export const navigation = [
  { href: "/", label: "Home" },
  { href: "/heritage", label: "Our Heritage" },
  { href: "/craft", label: "The Craft" },
  { href: "/collections", label: "Collections" },
  { href: "/atelier", label: "The Atelier" },
  { href: "/contact", label: "Contact" },
];

export type Film = { poster: string; src: string | null; alt: string; note: string };
export const media = {
  hero: {
    poster: "/media/images/hero/hero-poster.webp",
    src: "/media/videos/hero-tailoring.mp4",
    alt: "A cinematic study of the art of tailoring",
    note: "The Art of Tailoring · cinematic film",
  } as Film,
  heritage: {
    poster: "/media/images/heritage/master-tailor-portrait.webp",
    src: null,
    alt: "Illustrative portrait study of an older tailor at his workbench; not the Upul’s International owner",
    note: "Illustrative portrait · not the owner",
  } as Film,
  craft: {
    poster: "/media/images/craft/cutting.webp",
    src: null,
    alt: "Reference photograph of traditional tailoring shears cutting cloth",
    note: "Reference photography · Tima Miroshnichenko / Pexels",
  } as Film,
  atelier: {
    poster: "/media/images/atelier/workshop-royal.png",
    src: null,
    alt: "Illustrative heritage tailoring room with a walnut cutting table, fabric, a jacket on a dress form, and navy and burgundy furnishings",
    note: "Illustrative interior · not the Upul’s International atelier",
  } as Film,
  pattern: "/media/images/craft/pattern.webp",
  finishing: "/media/images/craft/finishing.webp",
};

export const collections = [
  {
    id: "ceremonial",
    title: "Ceremonial",
    subtitle: "For life’s defining occasions.",
    description: "An exploration of occasion dressing: a considered silhouette, a quieter palette, and details that mark the moment. Discuss your occasion and the possibilities of a personal commission.",
    image: "/media/images/collections/ceremonial.webp",
    alt: "Reference photograph of a dark formal suit on a mannequin",
    credit: "Jonathan Lusilva / Pexels",
    mood: "Occasion & distinction",
  },
  {
    id: "classic",
    title: "Classic",
    subtitle: "An enduring sense of style.",
    description: "The enduring language of tailoring, expressed through balanced proportions and thoughtful cloth. A starting point for a wardrobe that feels at ease with the person wearing it.",
    image: "/media/images/collections/classic.webp",
    alt: "Reference photograph of a blue pinstripe suit on a tailor’s mannequin",
    credit: "Roberto Montoya / Pexels",
    mood: "Poise & proportion",
  },
  {
    id: "signature",
    title: "Signature",
    subtitle: "Distinctly, unmistakably yours.",
    description: "A more individual expression of tailoring. Texture, tone and the smallest choices become a conversation about personal style, rather than a prescribed way to dress.",
    image: "/media/images/collections/signature.webp",
    alt: "Reference photograph of a textured brown jacket on a dress form",
    credit: "Zayona Fashion / Pexels",
    mood: "Texture & individuality",
  },
];

// Editorial prompts, deliberately undated until the owner’s history is recorded.
export const milestones = [
  { label: "The beginning", title: "A first thread.", copy: "The first encounter with tailoring. The teacher, the place, and the moment that began a lifetime’s work.", prompt: "Awaiting the master’s recollection" },
  { label: "The journey", title: "A craft, cultivated.", copy: "The lessons, challenges and turning points that shaped the tailor and the character of his work.", prompt: "Awaiting verified milestones" },
  { label: "The continuing story", title: "A lifetime in the making.", copy: "Approximately three decades devoted to tailoring in Sri Lanka. A personal story that continues with every new conversation.", prompt: "Experience supplied in the project brief" },
];

export const craftSteps = [
  { title: "The conversation", text: "The occasion, the way you move, the way you like to dress. Personal tailoring begins with understanding the person." },
  { title: "The choice of cloth", text: "Weight, handle and texture each influence how a garment feels. Explore cloth with your climate, purpose and preferences in mind." },
  { title: "Measure & proportion", text: "Measurements are a starting point. Posture, balance and personal preferences give a garment its individual direction." },
  { title: "Pattern & preparation", text: "The shape of a garment begins on paper. Lines and proportions translate an idea into the pieces that will become a whole." },
  { title: "Cutting & construction", text: "From the first cut to the joining of each piece, careful preparation allows the cloth and silhouette to work together." },
  { title: "Finishing & fitting", text: "A fitting invites refinement. The finished garment comes into focus through attention to comfort, movement and the smallest details." },
];
