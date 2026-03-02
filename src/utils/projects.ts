import type { Project } from "@/types/Project";
import PhoneHubImg from "/images/phonehub.png";
import MosaicImg from "/images/mosaic.png";
import MyBikeImg from "/images/mybike.png";
import EcoCosmeticsImg from "/images/ecocosmetics.png";

export const projects: Project[] = [
  {
    title: "PhoneHub",
    description: "phoneHubDesc",
    href: "https://github.com/oskushnir/react-phone-catalog",
    tags: [
      {
        name: "React",
        className:
          "bg-blue-50 text-blue-700 dark:bg-blue-950 dark:text-blue-300",
      },
      {
        name: "Redux Toolkit",
        className:
          "bg-green-50 text-green-700 dark:bg-green-950 dark:text-green-300",
      },
      {
        name: "API",
        className: "bg-sky-50 text-sky-700 dark:bg-sky-950 dark:text-sky-300",
      },
      {
        name: "State management",
        className:
          "bg-purple-50 text-purple-700 dark:bg-purple-950 dark:text-purple-300",
      },
    ],
    image: PhoneHubImg,
  },
  {
    title: "Mosaic of Numbers",
    description: "mosaicDesc",
    href: "https://github.com/oskushnir/js-2048",
    tags: [
      {
        name: "JavaScript",
        className:
          "bg-blue-50 text-blue-700 dark:bg-blue-950 dark:text-blue-300",
      },
      {
        name: "Game logic",
        className:
          "bg-green-50 text-green-700 dark:bg-green-950 dark:text-green-300",
      },
      {
        name: "CSS",
        className: "bg-sky-50 text-sky-700 dark:bg-sky-950 dark:text-sky-300",
      },
    ],
    image: MosaicImg,
  },
  {
    title: "MyBike",
    description: "myBikeDesc",
    href: "https://github.com/oskushnir/mybike-landing",
    tags: [
      {
        name: "HTML",
        className:
          "bg-blue-50 text-blue-700 dark:bg-blue-950 dark:text-blue-300",
      },
      {
        name: "CSS",
        className:
          "bg-green-50 text-green-700 dark:bg-green-950 dark:text-green-300",
      },
      {
        name: "Responsive design",
        className: "bg-sky-50 text-sky-700 dark:bg-sky-950 dark:text-sky-300",
      },
    ],
    image: MyBikeImg,
  },
  {
    title: "Eco Cosmetics",
    description: "ecoCosmeticsDesc",
    href: "https://github.com/oskushnir/eco-cosmetics-landing",
    tags: [
      {
        name: "HTML",
        className:
          "bg-blue-50 text-blue-700 dark:bg-blue-950 dark:text-blue-300",
      },
      {
        name: "CSS",
        className:
          "bg-green-50 text-green-700 dark:bg-green-950 dark:text-green-300",
      },
      {
        name: "Responsive design",
        className: "bg-sky-50 text-sky-700 dark:bg-sky-950 dark:text-sky-300",
      },
    ],
    image: EcoCosmeticsImg,
  },
];
