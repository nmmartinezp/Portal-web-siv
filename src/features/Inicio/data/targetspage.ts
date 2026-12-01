import { BookOpen, Compass, Drama } from "lucide-react";

const data = [
  {
    title: "Historia",
    href: "/historia",
    icon: BookOpen,
    content: "Conoce el pasado que dio forma a nuestra identidad.",
    imageSrc:
      "/portalsiv/fotos/lugares/iglesia%20catedral/lineadetiempoiglesiacatedralsiv.webp",
    imageAlt: "Iglesia Catedral de San Ignacio de Velasco en el año 1948",
  },
  {
    title: "Cultura",
    href: "/cultura",
    icon: Drama,
    content: "Tradiciones, musica, danza y la calidez de nuestra gente.",
    imageSrc:
      "/portalsiv/fotos/tradiciones/tallado/tallado%20de%20angeles.webp",
    imageAlt: "Tallado de angeles en madera, san ignacio de velasco",
  },
  {
    title: "Turismo",
    href: "/turismo",
    icon: Compass,
    content: "Paisajes unicos, aventuras y experiencias inolvidables.",
    imageSrc:
      "/portalsiv/fotos/lugares/plaza%20principal/vistaalacatedralplazaprincipalsiv.webp",
    imageAlt:
      "Vista desde la plaza principal de San Ignacio de Velasco hacia la Catedral",
  },
];

export default data;
