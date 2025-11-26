import { MediaType, Memory } from './types';

// INSTRUCTIONS FOR YOU:
// 1. Create a folder named 'public' in your project root.
// 2. Inside it, create a folder named 'assets'.
// 3. Drag your photos/videos there.
// 4. RENAME your files to match the 'url' names below (e.g., rename your beach photo to 'beach_hug.jpg').

export const MEMORIES: Memory[] = [
  {
    id: 1,
    type: MediaType.IMAGE,
    url: "./assets/beach_hug.jpg", // RENAME YOUR PHOTO: The one hugging on the beach (standing)
    caption: "Samundar kinare, tu aur main. Total filmy vibe! 🌊❤️",
    rotation: -2,
    date: "The Shuruwat"
  },
  {
    id: 2,
    type: MediaType.IMAGE,
    url: "./assets/iit_madras.jpg", // RENAME YOUR PHOTO: The one with 'IIT MADRAS' t-shirt (back view)
    caption: "IIT Madras wali smartness, but dil toh bacha hai ji. 🎓",
    rotation: 2,
    date: "Padhaku Days"
  },
  {
    id: 3,
    type: MediaType.IMAGE,
    url: "./assets/mirror_selfie.jpg", // RENAME YOUR PHOTO: The mirror selfie where she is hugging you from behind
    caption: "Muh chhupa ke pyaar? Chupke Chupke vibes! 🙈",
    rotation: -3,
    date: "Chori Chori"
  },
  {
    id: 4,
    type: MediaType.IMAGE,
    url: "./assets/floor_cuddle.jpg", // RENAME YOUR PHOTO: Sitting on the floor, leaning on shoulder (striped t-shirt)
    caption: "Zameen pe sitare nahi, hum dono hain. Sukoon. ✨",
    rotation: 3,
    date: "Sukoon"
  },
  {
    id: 5,
    type: MediaType.IMAGE,
    url: "./assets/travel_sleep.jpg", // RENAME YOUR PHOTO: Sleeping on the bus/train shoulder
    caption: "Safar khubsurat hai manzil se bhi... kyunki tu saath hai (so rahi hai). 🚌",
    rotation: -2,
    date: "Humsafar"
  },
  {
    id: 6,
    type: MediaType.IMAGE,
    url: "./assets/mirror_hug.jpg", // RENAME YOUR PHOTO: The other mirror selfie (blue dress/blue top)
    caption: "Palat! ...She's got my back, literally. 😎",
    rotation: 4,
    date: "Partner in Crime"
  },
  {
    id: 7,
    type: MediaType.IMAGE,
    url: "./assets/event_traditional.jpg", // RENAME YOUR PHOTO: Traditional wear (Red Kurta)
    caption: "Rab Ne Bana Di Jodi vibes. Look at us! 🔥",
    rotation: -3,
    date: "Desi Swag"
  },
  {
    id: 8,
    type: MediaType.IMAGE,
    url: "./assets/beach_hug_close.jpg", // RENAME YOUR PHOTO: The close-up hug on the beach
    caption: "Saat samundar paar... nahi, yahin beach pe theek hai. 😂",
    rotation: 3,
    date: "Love Wave"
  },
  {
    id: 9,
    type: MediaType.VIDEO,
    url: "./assets/dancing.mp4", // RENAME YOUR VIDEO: The dancing video
    caption: "Naach Basanti! When we forget the world and just vibe. 💃🕺",
    rotation: -2,
    date: "Full Nautanki"
  },
  {
    id: 10,
    type: MediaType.IMAGE,
    url: "./assets/head_massage.jpg", // RENAME YOUR PHOTO: Giving head massage/hair oiling
    caption: "This service is only available for VIPs (Very Important Pyar). 💆‍♂️",
    rotation: 2,
    date: "Seva Mein Hazir"
  },
  {
    id: 11,
    type: MediaType.IMAGE,
    url: "./assets/portrait.jpg", // RENAME YOUR PHOTO: Single portrait of her (floral/black top)
    caption: "Tera dhyan kidhar hai? Tera hero idhar hai! 😍",
    rotation: -4,
    date: "Meri Heroine"
  },
  {
    id: 12,
    type: MediaType.IMAGE,
    url: "./assets/saree_selfie.jpg", // RENAME YOUR PHOTO: The Saree Mirror Selfie
    caption: "Saree ke fall sa... kabhi match kiya re. Gorgeous! 💖",
    rotation: 2,
    date: "Desi Girl"
  },
  {
    id: 13,
    type: MediaType.VIDEO,
    url: "./assets/stairs_walk.mp4", // RENAME YOUR VIDEO: Walking up the stairs
    caption: "Tere haath mein mera haath ho, saari jannatein mere saath ho. 🎶",
    rotation: -3,
    date: "Saat Kadam"
  }
];

export const ANNIVERSARY_DATE = "2017-02-14";

export const LETTER_CONTENT = {
  title: "Meri Pyaari Nautanki,",
  body: [
    "Saat Saal! Can you believe it? 7 years of tolerating my PJs and me surviving your drama. (Just kidding, I love the drama).",
    "From those nerdy IIT days to random naps on buses, we’ve built a whole Bollywood movie of our own.",
    "Thank you for being my chai in a world of coffee, my sukoon in the chaos, and the only person I want to annoy for the rest of my life.",
    "Picture abhi baaki hai mere dost. This is just the interval. The second half is going to be even better."
  ],
  signature: "Tera Deewana"
};

export const SEVEN_VOWS = [
  { sanskrit: "Pratham Vachan", meaning: "My love for you won't fade away, never ever !!!" },
  { sanskrit: "Dwitiya Vachan", meaning: "I'll always make sure to give the \"mhm mhm u get it\" to make sure you can sleep well" },
  { sanskrit: "Tritiya Vachan", meaning: "I'll always irritate you a bit to seeee yourr one of the cutest roooopss :))))" },
  { sanskrit: "Chaturtha Vachan", meaning: "I'll always make sure to keep you protected in the best form that I could, like keeping you on the side of the road" },
  { sanskrit: "Pancham Vachan", meaning: "I'll always and always be your bestest sakhi to gossip and share interests" },
  { sanskrit: "Shastham Vachan", meaning: "I'll always support you when the crowd or the society isn't supporting you" },
  { sanskrit: "Saptam Vachan", meaning: "I'll always be the ear you want to yap to after the day and maybe to taste as well" },
];