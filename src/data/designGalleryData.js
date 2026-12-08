
import desain1 from "../assets/gallery/logo_hazzwayanstd.png"; 
import desain2 from "../assets/gallery/landing_page.png";
import desain3 from "../assets/gallery/poster_kajian.png"; 
import desain4 from "../assets/gallery/poster_dakwah.png"; 
import desain5 from "../assets/gallery/poster_dakwah2.png"; 
import desain6 from "../assets/gallery/ucapan_idulfitri.png"; 
import desain7 from "../assets/gallery/ucapan_iduladha.png"; 
import desain8 from "../assets/gallery/poster_kajian1.png";


export const DESIGN_CATEGORIES = [
  "Semua",
  "UI/UX & Web",
  "Poster & Publikasi",
  "Grafis & Identitas",
];

export const DESIGN_GALLERY_ITEMS = [
  { //Logo
    id: "design-1",
    title: "Brand Logo Hazzwayan Studio",
    category: "Logo",
    year: "2024",
    tool: "Figma",
    description:
      "Design logo untuk Hazzwayan Studio, sebuah studio kreatif yang fokus pada desain grafis dan branding.",
    image: desain1, 
  },
  { // UI UX
    id: "design-2",
    title: "Landing Page Design",
    category: "UI/UX & Web",
    year: "2024",
    tool: "Figma",
    description:
      "Design landing page untuk website perusahaan teknologi, menekankan pada pengalaman pengguna yang intuitif dan responsif.",
    image: desain2, 
  },
  { // Jadwal Kajian
    id: "design-3",
    title: "Poster Kajian Ust Abu Zakariya",
    category: "Poster & Publikasi",
    year: "2025",
    tool: "Figma",
    description:
      "Design poster untuk acara kajian yang diadakan oleh Ust Abu Zakariya, menampilkan informasi acara dengan visual yang menarik.",
    image: desain3,
    images: [desain3, desain8], 
  },
  { // Multi POster Dakwah
    id: "design-4",
    title: "Poster Dakwah",
    category: "Poster & Publikasi",
    year: "2025",
    tool: "Figma",
    description:
      "Design poster dakwah yang menampilkan pesan-pesan islami dengan visual yang menarik dan informatif.",
    image: desain4,
    images: [desain4, desain5], 
  },
  { // Multi Poster Hari 
    id: "design-6",
    title: "Poster Ucapan 2 Hari Raya",
    category: "Poster & Publikasi",
    year: "2024",
    tool: "Figma",
    description:
      "Design poster ucapan yang menampilkan pesan-pesan yang positif dengan visual yang menarik dan informatif.",
    image: desain6,
    images: [desain6, desain7], 
  },
];
