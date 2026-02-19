// Centralized search index for global search functionality
import { collections } from "./products";
import { guides } from "./guides";

// Import common images
import meditationSpace from "@/assets/meditation-space.jpg";

// Import therapy data
import therapyBalanceChakrasImage from "@/assets/terapia-balance-chakras.png";
import therapyCamaCristalesImage from "@/assets/terapia-cama-cristales.png";
import therapySanacionAngelicalImage from "@/assets/terapia-sanacion-angelical.jpg";
import therapyCanalizacionImage from "@/assets/terapia-canalizacion-seres-queridos.png";
import therapyLimpiezaImage from "@/assets/terapia-limpieza-energetica.jpg";

// Import course images
import cursoDespierta from "@/assets/curso-despierta-logo.png";
import cursoAsciende from "@/assets/curso-asciende-logo.png";
import cursoConecta from "@/assets/curso-conecta-logo.png";
import tallerArcangeles from "@/assets/taller-arcangeles.jpg";
import cursoLimpiezaCristales from "@/assets/curso-limpieza-cristales.webp";
import cursoProtegeEnergia from "@/assets/curso-protege-energia.webp";
import cursoTallerChakras from "@/assets/curso-taller-chakras.png";
import cursoSelloAura from "@/assets/curso-sello-aura.png";
import ceremoniaEquinoccioOtono from "@/assets/ceremonia-equinoccio-otono.webp";
import ceremoniaEquinoccioPrimavera from "@/assets/ceremonia-equinoccio-primavera.jpg";
import formacionCristaloterapia from "@/assets/formacion-cristaloterapia.webp";
import tallerAlquimiaMultidimensional from "@/assets/taller-alquimia-multidimensional.jpg";
import crystalBox2026 from "@/assets/crystal-box-2026.png";

export interface SearchResult {
  type: 'product' | 'therapy' | 'guide' | 'course' | 'video' | 'retreat';
  id: string;
  title: string;
  subtitle?: string;
  image?: string;
  price?: string;
  url?: string;
  searchText: string;
}

// Import retreat images
import groupMeditation from "@/assets/group-meditation.jpg";
import heroCrystals from "@/assets/hero-crystals.jpg";
import ceremonySession from "@/assets/community-session.jpg";
import jorgeMeditating from "@/assets/jorge-meditating.jpg";

// Retreats data
export const retreatsData = [
  {
    id: "egipto",
    title: "Egipto Místico",
    subtitle: "El origen de la sabiduría primordial",
    image: meditationSpace,
  },
  {
    id: "glastonbury",
    title: "Glastonbury – Corazón de Gaia",
    subtitle: "Sanación del corazón y conexión con la Tierra",
    image: groupMeditation,
  },
  {
    id: "chichen-itza",
    title: "Chichén Itzá – Tierras Mayas",
    subtitle: "El lenguaje del tiempo y el equilibrio natural",
    image: heroCrystals,
  },
  {
    id: "mexico-magico",
    title: "México Mágico",
    subtitle: "Medicina ancestral y retorno al corazón",
    image: ceremonySession,
  },
  {
    id: "sedona",
    title: "Sedona y otros portales energéticos",
    subtitle: "Expansión y conciencia multidimensional",
    image: jorgeMeditating,
  },
];

// Therapies data
export const therapiesData = [
  {
    id: "1",
    name: "Balance de Chakras y Aura",
    description: "Diagnóstico energético de los 7 chakras con equilibrio y alineación a través de cuarzos y péndulo.",
    image: therapyBalanceChakrasImage,
    price: "$1,600 MXN"
  },
  {
    id: "2",
    name: "Cama de Cristales",
    description: "Modalidad de sanación que combina cristaloterapia con cromoterapia para una experiencia única.",
    image: therapyCamaCristalesImage,
    price: "$1,500 MXN"
  },
  {
    id: "3",
    name: "Sanación Angelical",
    description: "Sesión privada de sanación guiada por los ángeles y Arcángeles para sanar asuntos de tu vida.",
    image: therapySanacionAngelicalImage,
    price: "$3,500 MXN"
  },
  {
    id: "4",
    name: "Canalización de Seres Queridos",
    description: "Comunicación con seres queridos que han partido guiada por los ángeles.",
    image: therapyCanalizacionImage,
    price: "$3,500 MXN"
  },
  {
    id: "5",
    name: "Limpieza Energética",
    description: "Sesión de limpieza y liberación de energías densas acumuladas.",
    image: therapyLimpiezaImage,
    price: "$1,200 MXN"
  }
];

// Courses data
export const coursesData = [
  {
    id: "limpieza-cristales",
    title: "Limpieza y Activación de Cristales",
    subtitle: "Conecta con su sabiduría y poder",
    image: cursoLimpiezaCristales,
    price: "$500 MXN / $10 USD"
  },
  {
    id: "protege-energia",
    title: "Protege tu Energía",
    subtitle: "Técnicas para despejar negatividad y proteger tu energía",
    image: cursoProtegeEnergia,
    price: "$1,160 MXN / $58 USD"
  },
  {
    id: "taller-chakras",
    title: "Taller de Chakras",
    subtitle: "Equilibra tus Chakras para un estado de salud y bienestar",
    image: cursoTallerChakras,
    price: "$1,500 MXN / $85 USD"
  },
  {
    id: "taller-arcangeles",
    title: "Taller de Arcángeles",
    subtitle: "Encuentra paz, claridad y guía espiritual",
    image: tallerArcangeles,
    price: "Desde $4,111 MXN"
  },
  {
    id: "alquimia-multidimensional",
    title: "Taller Alquimia y Ser Multidimensional",
    subtitle: "Enseñanzas de Merlín para activar tu maestría del tiempo y espacio",
    image: tallerAlquimiaMultidimensional,
    price: "Desde $7,777 MXN"
  },
  {
    id: "sello-aura",
    title: "Sello de Aura",
    subtitle: "Protección Angelical con Arcángel Miguel",
    image: cursoSelloAura,
    price: "GRATIS"
  },
  {
    id: "asciende",
    title: "ASCIENDE: Portal de Luz",
    subtitle: "Experiencia de mentoría y transformación",
    image: cursoAsciende,
    price: "$540/mes"
  },
  {
    id: "conecta",
    title: "CONECTA: Portal de Luz",
    subtitle: "Tu ancla espiritual mensual",
    image: cursoConecta,
    price: "Desde $49/mes"
  },
  {
    id: "despierta",
    title: "DESPIERTA: Portal de Luz",
    subtitle: "Membresía de transformación espiritual",
    image: cursoDespierta,
    price: "$343.97/mes"
  },
  {
    id: "equinoccio-otono-2026",
    title: "Ceremonia Equinoccio de Otoño 2026",
    subtitle: "Agradecer, cosechar y bendecir - Tiempo de gratitud",
    image: ceremoniaEquinoccioOtono,
    price: "Ver opciones"
  },
  {
    id: "equinoccio-primavera-2026",
    title: "Ceremonia Equinoccio de Primavera",
    subtitle: "El día más poderoso del año para manifestar y renacer",
    image: ceremoniaEquinoccioPrimavera,
    price: "Desde $755 MXN"
  },
  {
    id: "cristaloterapia",
    title: "Formación en Cristaloterapia Básica",
    subtitle: "ÚNICO CURSO EN 2025 - El llamado de la Energía Cristalina",
    image: formacionCristaloterapia,
    price: "Desde $4,783/mes"
  },
  {
    id: "crystal-box-2026",
    title: "Crystal Box 2026",
    subtitle: "12 meses · 12 cristales · 1 propósito: elevar tu frecuencia",
    image: crystalBox2026,
    price: "Desde $1,900 MXN"
  }
];

// Videos data
export const videosData = [
  { id: "5_2PaP3YFak", title: "Meditación Angelical ONE" },
  { id: "rq3FDYRwJV0", title: "Conexión con los Ángeles" },
  { id: "GH5Op8E46GQ", title: "Sanación Energética Guiada" },
  { id: "f3LFmtaDfoc", title: "Mensaje de los Arcángeles" },
  { id: "iObxyCeldbw", title: "Meditación con Cristales" },
];

// Build the search index
export function buildSearchIndex(): SearchResult[] {
  const results: SearchResult[] = [];

  // Add products from all collections
  collections.forEach(collection => {
    collection.products.forEach(product => {
      results.push({
        type: 'product',
        id: product.id.toString(),
        title: product.name,
        subtitle: product.description?.slice(0, 80),
        image: product.image,
        price: product.price,
        url: `/tienda?product=${product.id}`,
        searchText: `${product.name} ${product.description || ''} ${product.badge || ''} ${collection.name}`.toLowerCase()
      });
    });
  });

  // Add therapies
  therapiesData.forEach(therapy => {
    results.push({
      type: 'therapy',
      id: therapy.id,
      title: therapy.name,
      subtitle: therapy.description,
      image: therapy.image,
      price: therapy.price,
      url: `/terapias?therapy=${therapy.id}`,
      searchText: `${therapy.name} ${therapy.description} terapia sanación healing`.toLowerCase()
    });
  });

  // Add guides
  guides.forEach(guide => {
    results.push({
      type: 'guide',
      id: guide.id.toString(),
      title: guide.title,
      subtitle: guide.excerpt,
      image: guide.image,
      url: `/guia-angelical/${guide.slug}`,
      searchText: `${guide.title} ${guide.excerpt} ${guide.content} guía angelical espiritual`.toLowerCase()
    });
  });

  // Add courses
  coursesData.forEach(course => {
    results.push({
      type: 'course',
      id: course.id,
      title: course.title,
      subtitle: course.subtitle,
      image: course.image,
      price: course.price,
      url: `/escuela?course=${course.id}`,
      searchText: `${course.title} ${course.subtitle} curso taller formación escuela`.toLowerCase()
    });
  });

  // Add videos
  videosData.forEach(video => {
    results.push({
      type: 'video',
      id: video.id,
      title: video.title,
      image: `https://img.youtube.com/vi/${video.id}/hqdefault.jpg`,
      url: `/comunidad?video=${video.id}`,
      searchText: `${video.title} video youtube meditación comunidad`.toLowerCase()
    });
  });

  // Add retreats
  retreatsData.forEach(retreat => {
    results.push({
      type: 'retreat',
      id: retreat.id,
      title: retreat.title,
      subtitle: retreat.subtitle,
      image: retreat.image,
      url: `/retiros`,
      searchText: `${retreat.title} ${retreat.subtitle} retiro viaje espiritual sagrado`.toLowerCase()
    });
  });

  return results;
}

export const searchIndex = buildSearchIndex();
