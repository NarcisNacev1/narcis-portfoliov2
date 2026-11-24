export type Project = {
  id: number;
  name: string;
  description: string;
  image: string;
};

export const PROJECTS: Project[] = [
  {
    id: 1,
    name: "Lonely Knight",
    description:
      "Designed as a 2D action-adventure game, LonelyKnight challenged me to apply core C++ concepts in a real-world application.",
    image: "/projects/LonelyKnight.png"
  },
  {
    id: 2,
    name: "Next Match",
    description:
      "A Django REST framework project that manages CV uploads and ranks job positions based on relevance. ",
    image: "/projects/NextMatch.png"
  },
  {
    id: 3,
    name: "Scripted",
    description:
      " social media platform tailored for developers, offering features like post creation, commenting, liking, following, and direct messaging.",
    image: "/projects/Scripted.png"
  },
  {
    id: 4,
    name: "Aurora",
    description:
      "A Linux-based system monitoring tool for real-time diagnostics and activity tracking. Features CPU, memory, and disk monitoring with automated email alerts and USB automation capabilities.",
    image: "/projects/Aurora.png"
  }
];
