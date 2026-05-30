import { Project, Skill } from './types';

// Let's use the exact image paths that were generated in previous steps
export const AVATAR_IMAGE = "https://i.ibb.co/3mHv7cTf/image.png";

export const PROJECTS: Project[] = [
  {
    id: "school-06",
    title: "WISDOM PUBLIC SCHOOL — Dynamic Academic Campaign Poster",
    category: "Graphic Design",
    description: "This vibrant admission poster employs an energetic color palette of schoolhouse yellow, bold red, and crisp black to instantly capture attention and convey a lively, forward-thinking academic atmosphere. The design seamlessly balances a clean, high-impact sans-serif typographic hierarchy with circular photo compositions and playful background line art to present key enrollment information in a structured, visually engaging layout.",
    image: "https://i.ibb.co/CKj4HG3n/image.png",
    behanceUrl: "",
    tags: ["Flyer Design", "Academic Branding", "Visual Hierarchy", "Layout Design"]
  },
  {
    id: "spotify-05",
    title: "EPIC ORCHESTRAL MUSIC — Bold Minimalist Vinyl Album Art",
    category: "Graphic Design",
    description: "This striking album cover concept features a high-contrast, minimalist graphic of a vinyl record and tonearm set against a vibrant, energetic yellow backdrop. The composition masterfully balances dynamic diagonal lines with clean geometric curves, anchored by a sophisticated cobalt blue serif typeface that commands attention in the bottom-right corner to evoke a sleek, modern retro aesthetic.",
    image: "https://i.ibb.co/MDqD7HyM/image.png",
    behanceUrl: "",
    tags: ["Album Cover Design", "Minimalist Vector", "Retro Revival", "Bold Typography"]
  },
  {
    id: "print-01",
    title: "PARIS ROMANCE — Editorial Poster Design",
    category: "Graphic Design",
    description: "An elegant, high-contrast editorial poster capturing the romantic spirit of classical Paris, featuring bold warm colors, retro serif typography, and a framed Eiffel Tower photograph.",
    image: "https://i.ibb.co/rRWJvsbK/image.png",
    behanceUrl: "",
    tags: ["Paris", "Editorial", "Minimalism", "Typography"]
  },
  {
    id: "social-02",
    title: "BLAST ENERGY — Instagram Advertisement Design",
    category: "Social Media Design",
    description: "A dynamic, high-impact Instagram advertisement post designed to launch BLAST Energy Drink. This creative features a sharp, high-contrast mockup of three sleek cans surrounded by intense electric blue lightning and recurring futuristic titles, engineered specifically for thumb-stopping social media engagement.",
    image: "https://i.ibb.co/shfBSXm/image.png",
    behanceUrl: "",
    tags: ["Instagram Ad", "Social Media Design", "Ad Creative", "Blast Energy"]
  },
  {
    id: "logo-03",
    title: "CHESS — Stark Minimalist Poster Design",
    category: "Graphic Design",
    description: "A premium high-contrast conceptual poster exploring optical reverse-ground harmony, featuring black-and-white chess piece silhouettes and typographical columns dedicated to chess history.",
    image: "https://i.ibb.co/7dNGCRDh/image.png",
    behanceUrl: "",
    tags: ["Chess", "Minimalism", "Poster Design", "Typography"]
  },
  {
    id: "logo-04",
    title: "KISHOR HOMEO CLINIC — Modern Holistic Wellness Branding",
    category: "Logo Design",
    description: "A comprehensive brand identity combining clean modern typography with a minimalist logo of abstract figures and a medical mortar and pestle, beautifully presenting a trustworthy and cohesive natural health agency presence.",
    image: "https://i.ibb.co/XZ2q095F/image.png",
    behanceUrl: "",
    tags: ["Brand Identity", "Medical Logo", "Stationery Design", "Corporate Branding"]
  }
];

export const SKILLS: Skill[] = [
  {
    id: "skill-print",
    title: "Print Design",
    description: "Visual editorial systems, pristine typographic layouts, book architectures, and premium tactile brand collaterals crafted with extreme grid precision.",
    iconName: "BookOpen",
    accentColor: "rgba(255, 77, 255, 0.4)" // Soft magenta tint
  },
  {
    id: "skill-social",
    title: "Social Media Design",
    description: "Engaging, curated social campaign spaces and fluid narrative aesthetics designed to shape emotional brand connections and modern editorial stories.",
    iconName: "Sparkles",
    accentColor: "rgba(0, 229, 255, 0.4)" // Neon cyan tint
  },
  {
    id: "skill-logo",
    title: "Logo Design",
    description: "Timeless monogram identity, elegant custom lettering, brand systems, and geometric marks designed for high-end creative distinction.",
    iconName: "Compass",
    accentColor: "rgba(139, 92, 246, 0.4)" // Lavender highlights
  }
];

export const PERSONAL_INFO = {
  name: "Tanmay Rajpoot",
  alias: "ICEY",
  avatar: "https://i.ibb.co/3mHv7cTf/image.png",
  role: "Creative Designer • Creative Thinker",
  aboutShort: "Focused on creating clean, meaningful, and visually engaging designs that blend creativity with modern aesthetics.",
  aboutDetailed: "I am Tanmay Rajpoot, a passionate graphic designer focused on creating clean, meaningful, and visually engaging designs that blend creativity with modern aesthetics. From social media visuals to logo design and print branding, I enjoy transforming ideas into impactful visual experiences. My work is inspired by minimalism, bold creativity, and attention to detail, with the goal of building designs that feel both timeless and expressive.",
  creativePhilosophy: "Good design is obvious. Great design is transparent, blending modern minimalist aesthetics with purposeful creative expression.",
  email: "tanmayrajpoot515@gmail.com",
  socials: [
    { name: "Youtube", url: "https://www.youtube.com/@IceyGolem", icon: "Youtube" },
    { name: "Discord", url: "icey_21082", icon: "MessageSquare" },
    { name: "Instagram", url: "", icon: "Instagram" },
    { name: "Fiverr", url: "", icon: "Briefcase" },
    { name: "LinkedIn", url: "", icon: "Linkedin" }
  ]
};
