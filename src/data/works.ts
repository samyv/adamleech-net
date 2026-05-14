import type { ImageMetadata } from "astro";
import work01 from "../assets/works/work-01.jpeg";
import work02 from "../assets/works/work-02.jpg";
import work03 from "../assets/works/work-03.jpg";
import work04 from "../assets/works/work-04.jpg";
import work05 from "../assets/works/work-05.jpg";

export interface Work {
  slug: string;
  title: string;
  year: string;
  medium: string;
  dimensions?: string;
  image: ImageMetadata;
  aspect: "landscape" | "portrait" | "square";
  description?: string;
}

export const works: Work[] = [
  {
    slug: "field-of-view",
    title: "Field of View",
    year: "2021",
    medium: "oil on linen",
    dimensions: "180 × 240 cm",
    image: work01,
    aspect: "landscape",
    description:
      "A panoramic study of the periphery — what is held inside the line of sight and what falls outside of it.",
  },
  {
    slug: "brain-stem",
    title: "Brain Stem",
    year: "2021",
    medium: "oil and sequins on linen",
    dimensions: "150 × 180 cm",
    image: work02,
    aspect: "landscape",
    description:
      "Part of the SMAK residency body of work. Painted surface set against a dense, mineral application of sequins.",
  },
  {
    slug: "interior-quiet",
    title: "Interior, Quiet",
    year: "2019",
    medium: "oil on linen",
    dimensions: "120 × 120 cm",
    image: work03,
    aspect: "square",
    description:
      "Made for a YouMe iteration. The painting was hung in a private dining room for the duration of the exhibition.",
  },
  {
    slug: "the-hard-problem",
    title: "The Hard Problem",
    year: "2023",
    medium: "oil and mixed media on linen",
    dimensions: "200 × 200 cm",
    image: work04,
    aspect: "square",
    description:
      "A long meditation on subjective experience — the title borrowed from David Chalmers and held without irony.",
  },
  {
    slug: "speech-bubble",
    title: "Speech Bubble",
    year: "2020",
    medium: "oil on linen",
    dimensions: "140 × 90 cm",
    image: work05,
    aspect: "portrait",
    description:
      "The vertical format treats language as a shape — a column that arrives at the viewer in one breath.",
  },
];

export const worksBySlug = Object.fromEntries(works.map((w) => [w.slug, w]));
