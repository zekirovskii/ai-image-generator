export const SAMPLE_PROMPTS = [
  // Fantastik & Büyülü
  "A witch's cottage in fall with magic herbs in the garden",
  "A steampunk mechanical dragon breathing steam",
  "A cozy library with floating books and magical atmosphere",
  "A fairy village built inside giant mushrooms",
  "A knight in shining armor fighting a giant troll",

  // Sci-Fi & Cyberpunk
  "A futuristic cityscape with flying cars and neon lights",
  "A cyberpunk street scene with holographic advertisements",
  "A space station orbiting a distant planet",
  "A robot repairing another robot in a neon workshop",
  "A hacker surrounded by floating holographic code",
  "A cybernetic wolf with glowing red eyes",

  // Doğa & Manzara
  "A serene mountain lake at sunset with reflection",
  "A tropical beach with bioluminescent waves at night",
  "A volcano erupting under a starry night sky",
  "An endless field of sunflowers under a stormy sky",
  "A misty forest path with rays of morning sunlight",
  "A canyon with a glass bridge connecting cliffs",

  // Şehir & Modern
  "A vintage car in a retro diner parking lot",
  "A bustling Moroccan market with colorful lanterns",
  "A rainy Paris street with reflections of the Eiffel Tower",
  "A New York rooftop garden with city skyline view",
  "A medieval village square during a festival",

  // Sanat Stili / Objeler
  "A surreal melting clock inspired by Salvador Dalí",
  "A glass teapot filled with galaxies instead of tea",
  "A hyper-realistic portrait of a cyberpunk fox",
  "A watercolor painting of a rainy street scene",
  "A low-poly 3D render of a dragon in flight",
  "A pixel art spaceship exploring an alien world",
  "A futuristic motorcycle speeding through neon tunnels"
];


export const getRandomPrompt = () => {
  return SAMPLE_PROMPTS[Math.floor(Math.random() * SAMPLE_PROMPTS.length)];
};
