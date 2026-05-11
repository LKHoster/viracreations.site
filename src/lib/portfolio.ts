import jersey1 from "@/assets/portfolio/jersey-1.jpg";
import jersey2 from "@/assets/portfolio/jersey-2.jpg";
import poster1 from "@/assets/portfolio/poster-1.jpg";
import poster2 from "@/assets/portfolio/poster-2.jpg";
import socialAqua from "@/assets/portfolio/social-aqua.jpg";
import socialPhoto from "@/assets/portfolio/social-photography.jpg";
import character1 from "@/assets/portfolio/character-1.jpg";
import character2 from "@/assets/portfolio/character-2.jpg";
import character3 from "@/assets/portfolio/character-3.jpg";
import character4 from "@/assets/portfolio/character-4.jpg";
import postPubg from "@/assets/portfolio/post-pubg.jpg";
import postSocial from "@/assets/portfolio/post-social.jpg";

export type PortfolioCategory =
  | "Shirt designs"
  | "Posts"
  | "Socialmedia designs"
  | "Logo designs"
  | "Tournament posts";

export interface PortfolioItem {
  src: string;
  title: string;
  category: PortfolioCategory;
}

export const portfolio: PortfolioItem[] = [
  { src: jersey1, title: "Jersey 1", category: "Shirt designs" },
  { src: jersey2, title: "Jersey 2", category: "Shirt designs" },
  { src: poster1, title: "post 1", category: "Posts" },
  { src: poster2, title: "post 2", category: "Posts" },
  { src: socialAqua, title: "Socialmedia 1", category: "Socialmedia designs" },
  { src: socialPhoto, title: "Socialmedia 2", category: "Socialmedia designs" },
  { src: character1, title: "logo example 1", category: "Logo designs" },
  { src: character2, title: "logo example 2", category: "Logo designs" },
  { src: character3, title: "logo example 3", category: "Logo designs" },
  { src: character4, title: "logo example 4", category: "Logo designs" },
  { src: postPubg, title: "Tournament post 1", category: "Tournament posts" },
  { src: postSocial, title: "Socialmedia 3", category: "Socialmedia designs" },
];

export const categories: ("All" | PortfolioCategory)[] = [
  "All",
  "Shirt designs",
  "Posts",
  "Socialmedia designs",
  "Logo designs",
  "Tournament posts",
];
