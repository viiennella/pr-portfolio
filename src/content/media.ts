export type ImageAsset = {
  kind: "image";
  src: string;
  alt: string;
  availability: "ready" | "commission";
  aspectRatio: `${number} / ${number}`;
  role: "hero" | "cover" | "editorial" | "poster";
};

export type VideoAsset = {
  kind: "video";
  desktopSrc: string | null;
  mobileSrc: string | null;
  posterSrc: string | null;
  durationTargetSeconds: number;
  muted: true;
  loop: true;
};

export const media = {
  homePortrait: {
    kind: "image",
    src: "/images/hero/portrait.avif",
    alt: "Portrait photograph used in the homepage introduction.",
    availability: "ready",
    aspectRatio: "4 / 5",
    role: "hero",
  },

  homeFilm: {
    kind: "video",
    desktopSrc: "/media/hero-video.mp4",
    mobileSrc: null,
    posterSrc: null,
    durationTargetSeconds: 12,
    muted: true,
    loop: true,
  },

  conceptCovers: {
    attention: {
      kind: "image",
      src: "/images/concepts/attention-cover.webp",
      alt: "Editorial cover image for the attention and reputation study.",
      availability: "ready",
      aspectRatio: "4 / 5",
      role: "cover",
    },
    destination: {
      kind: "image",
      src: "/images/concepts/coast-cover.webp",
      alt: "Coastal editorial image for the destination positioning study.",
      availability: "ready",
      aspectRatio: "4 / 5",
      role: "cover",
    },
    culture: {
      kind: "image",
      src: "/images/concepts/culture-cover.webp",
      alt: "Editorial image for the cultural partnership study.",
      availability: "ready",
      aspectRatio: "4 / 5",
      role: "cover",
    },
    executive: {
      kind: "image",
      src: "/images/concepts/founder-cover.webp",
      alt: "Editorial image for the executive visibility study.",
      availability: "ready",
      aspectRatio: "4 / 5",
      role: "cover",
    },
    launch: {
      kind: "image",
      src: "/images/concepts/launch-cover.webp",
      alt: "Proposed cover image for the launch strategy study.",
      availability: "commission",
      aspectRatio: "4 / 5",
      role: "cover",
    },
    reputation: {
      kind: "image",
      src: "/images/concepts/reputation-cover.webp",
      alt: "Proposed cover image for the reputation and issues study.",
      availability: "commission",
      aspectRatio: "4 / 5",
      role: "cover",
    },
    craft: {
      kind: "image",
      src: "/images/concepts/craft-cover.webp",
      alt: "Proposed cover image for the craft and communications study.",
      availability: "commission",
      aspectRatio: "4 / 5",
      role: "cover",
    },
  },
} satisfies {
  homePortrait: ImageAsset;
  homeFilm: VideoAsset;
  conceptCovers: Record<string, ImageAsset>;
};
