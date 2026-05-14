export interface VideoWork {
  slug: string;
  title: string;
  year: string;
  duration: string;
  description: string;
  featured?: boolean;
}

export const videos: VideoWork[] = [
  {
    slug: "do-you-love-me",
    title: "Do You Love Me?",
    year: "2009",
    duration: "10 min 09 s",
    description:
      "Single-channel video. First exhibited in the solo presentation at Moderna Museet, Malmö. German Film Critics Association Award, KunstFilmBiennale Cologne, 2009.",
    featured: true,
  },
  {
    slug: "the-clairvoyant-guide",
    title: "The Clairvoyant Guide",
    year: "2014",
    duration: "07 min 24 s",
    description: "Voiceover and slow camera traversal through an interior. Screened at IFFR.",
  },
  {
    slug: "speech-bubble",
    title: "Speech Bubble",
    year: "2008",
    duration: "04 min 11 s",
    description: "A short on the architecture of an utterance — sound, image, and the gap between them.",
  },
  {
    slug: "introduction-to-neuropsychology",
    title: "Introduction to Neuropsychology",
    year: "2012",
    duration: "12 min 47 s",
    description: "A lecture-format piece, scripted and performed. Single channel, colour, sound.",
  },
  {
    slug: "the-hard-problem",
    title: "The Hard Problem",
    year: "2018",
    duration: "09 min 33 s",
    description: "A companion to the painting of the same title. The two were exhibited together in 2019.",
  },
];
