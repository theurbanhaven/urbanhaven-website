export type Project = {
  slug: string;
  title: string;
  location: string;
  type: string;
  photos: string[];
};

export const projects: Project[] = [
  {
    slug: "grand-omaxe-noida",
    title: "Grand Omaxe",
    location: "Sector 93, Noida",
    type: "3BHK",

    photos: [
      "/Portfolio/IMG1.jpg",
      "/Portfolio/IMG_2.PNG",
      "/Portfolio/IMG_3.PNG",
    ],
  },

  {
    slug: "urban-nest-delhi",
    title: "Urban Nest",
    location: "Dwarka, Delhi",
    type: "2BHK",

    photos: [
      "/portfolio/p2-1.jpg",
      "/portfolio/p2-2.jpg",
      "/portfolio/p2-3.jpg",
    ],
  },

  {
    slug: "ivory-villa",
    title: "Ivory Villa",
    location: "Sector 57, Gurugram",
    type: "Villa",

    photos: [
      "/portfolio/p3-1.jpg",
      "/portfolio/p3-2.jpg",
      "/portfolio/p3-3.jpg",
    ],
  },

  {
    slug: "sunlit-apartment",
    title: "Sunlit Apartment",
    location: "Indirapuram, Ghaziabad",
    type: "3BHK",

    photos: [
      "/portfolio/p4-1.jpg",
      "/portfolio/p4-2.jpg",
      "/portfolio/p4-3.jpg",
    ],
  },

  {
    slug: "terracotta-home",
    title: "Terracotta Home",
    location: "Greater Noida West",
    type: "2BHK",

    photos: [
      "/portfolio/p5-1.jpg",
      "/portfolio/p5-2.jpg",
      "/portfolio/p5-3.jpg",
    ],
  },

  {
    slug: "studio-workspace",
    title: "Studio Workspace",
    location: "Nehru Place, Delhi",
    type: "Office",

    photos: [
      "/portfolio/p6-1.jpg",
      "/portfolio/p6-2.jpg",
      "/portfolio/p6-3.jpg",
    ],
  },
];