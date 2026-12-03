import { siteConfig } from "@/lib/config";

/** Official SchoolHub SA playlist: “SchoolHub SA - User Tours” by Cyber Developers. */
export const trainingPlaylistId = "PLK-Fa1czypUk";

export const trainingPlaylist = {
  title: "SchoolHub SA - User Tours",
  description:
    "A full SchoolHub SA tour, split by role. These videos walk through the live SchoolHub SA platform as each user sees it.",
  watchUrl: siteConfig.social.youtube,
  embedUrl: `https://www.youtube-nocookie.com/embed/videoseries?list=${trainingPlaylistId}`,
} as const;

export const trainingVideos = [
  {
    id: "A-IfeK9UzDM",
    title: "SchoolHub SA - Overview",
    description: "An overview of the live SchoolHub SA platform.",
  },
  {
    id: "fpAJThCGcUs",
    title: "SchoolHub SA - School Admin Tour",
    description: "The platform as a school administrator sees it.",
  },
  {
    id: "fY7REElNNnA",
    title: "SchoolHub SA - Principal Tour",
    description: "The platform as a principal sees it.",
  },
  {
    id: "lGsNoMFePlQ",
    title: "SchoolHub SA - Finance Tour",
    description: "The platform as finance staff see it.",
  },
  {
    id: "5rbD2KI3Khc",
    title: "SchoolHub SA - Lecturer / Teacher Tour",
    description: "The platform as a lecturer or teacher sees it.",
  },
  {
    id: "PusLnjZvsXA",
    title: "SchoolHub SA - HR Tour",
    description: "The platform as HR staff see it.",
  },
  {
    id: "P5n8pBY4BEY",
    title: "SchoolHub SA - Learner Tour",
    description: "The platform as a learner sees it.",
  },
  {
    id: "pkwotNbAiRk",
    title: "SchoolHub SA - Parent Tour",
    description: "The platform as a parent sees it.",
  },
  {
    id: "sEyNeOFqBsw",
    title: "SchoolHub SA - Security Tour",
    description: "The platform as security staff see it.",
  },
] as const;

export function trainingVideoUrl(id: string): string {
  return `https://www.youtube.com/watch?v=${id}&list=${trainingPlaylistId}`;
}
