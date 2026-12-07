
import desain1 from "../assets/gallery/logo_hazzwayanstd.png"; // Ganti dengan path gambar desainmu
import desain2 from "../assets/gallery/landing_page.png";



export const DESIGN_CATEGORIES = [
  "Semua",
  "UI/UX & Web",
  "Poster & Publikasi",
  "Grafis & Identitas",
];

export const DESIGN_GALLERY_ITEMS = [
  {
    id: "design-1",
    title: "Brand Logo Hazzwayan Studio",
    category: "Logo",
    year: "2024",
    tool: "Figma",
    description:
      "Design logo untuk Hazzwayan Studio, sebuah studio kreatif yang fokus pada desain grafis dan branding.",
    image: desain1, // isi dengan import gambar desainmu
  },
    {
    id: "design-2",
    title: "Landing Page Design",
    category: "UI/UX & Web",
    year: "2024",
    tool: "Figma",
    description:
      "Design landing page untuk website perusahaan teknologi, menekankan pada pengalaman pengguna yang intuitif dan responsif.",
    image: desain2, // isi dengan import gambar desainmu
  },
    {
    id: "design-3",
    title: "Poster Kajian Ust Abu Zakariya",
    category: "Poster & Publikasi",
    year: "2025",
    tool: "Figma",
    description:
      "Design poster untuk acara kajian yang diadakan oleh Ust Abu Zakariya, menampilkan informasi acara dengan visual yang menarik.",
    image: desain3, // isi dengan import gambar desainmu
  },

];