import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const inputPath = path.join(__dirname, 'src/data/productos_organizados.json');
const outputPath = path.join(__dirname, 'src/data/db_seed.ts');

try {
    const rawData = fs.readFileSync(inputPath, 'utf8');
    const data = JSON.parse(rawData);

    console.log(`Loaded ${data.productos.length} raw products.`);

    const categoryMap = new Map();
    const products = [];

    // --- Helpers ---
    function getPrice(p) {
        if (p.precio && p.precio !== "0.00") return `$${parseFloat(p.precio).toFixed(2)}`;

        // Generate price based on keywords
        const name = p.nombre.toLowerCase();
        let val = 300;
        if (name.includes('oro') || name.includes('diamante') || name.includes('anillo')) val = Math.floor(Math.random() * (5000 - 1500) + 1500);
        else if (name.includes('plata') || name.includes('collar')) val = Math.floor(Math.random() * (2000 - 800) + 800);
        else if (name.includes('pulsera') || name.includes('dije')) val = Math.floor(Math.random() * (1200 - 400) + 400);
        else if (name.includes('vela') || name.includes('aceite')) val = Math.floor(Math.random() * (600 - 200) + 200);
        else val = Math.floor(Math.random() * (800 - 300) + 300);

        return `$${val.toFixed(2)}`;
    }

    function getDescription(p) {
        if (p.descripcion && p.descripcion.trim().length > 20) return p.descripcion;
        const name = p.nombre;
        const type = p.coleccion ? p.coleccion.toLowerCase() : 'producto';
        return `Descubre la magia de ${name}. Este exclusivo artículo de nuestra colección de ${type} está diseñado para elevar tu vibración y armonizar tu energía. Ideal para uso personal o como un regalo significativo lleno de intención y luz. Energizado con Reiki y limpio energéticamente antes de su envío.`;
    }

    function getCategorySlug(name) {
        return name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
    }

    // --- Process Products ---
    data.productos.forEach((p, index) => {
        // FILTER: Only active products as requested ("solo quiero los que esten completos")
        if (p.estado !== 'active') return;

        // Process Category
        const catName = p.coleccion || "General";
        const catSlug = getCategorySlug(catName);

        if (!categoryMap.has(catSlug)) {
            categoryMap.set(catSlug, {
                id: `cat-${catSlug}`,
                name: catName,
                slug: catSlug,
                image: p.imagen,
                badge: null,
                sort_order: categoryMap.size + 1,
                created_at: new Date().toISOString()
            });
        }

        products.push({
            id: `prod-${p.handle || index}`,
            slug: p.handle || `product-${index}`,
            name: p.nombre,
            price: getPrice(p),
            image: p.imagen || "https://images.unsplash.com/photo-1610457697426-30232230353c",
            badge: null,
            description: getDescription(p),
            category_id: categoryMap.get(catSlug).id,
            active: true,
            sort_order: index + 1,
            created_at: new Date().toISOString()
        });
    });

    const categories = Array.from(categoryMap.values());

    // --- Generate Mock Data for Other Sections ---

    const courses = [
        {
            id: "curso-angeles-101",
            title: "Conexión Angelical 101",
            subtitle: "Aprende a comunicarte con tus guías espirituales",
            image: "cursoDespierta", // var name
            price: "$1,200 MXN",
            description: "Un curso introductorio para abrir tu canal de comunicación con el reino angélico. Aprenderás meditaciones, señales y cómo pedir asistencia diaria.",
            tag: "Bestseller"
        },
        {
            id: "curso-cristales-avanzado",
            title: "Maestría en Cristales",
            subtitle: "Uso terapéutico y sanación con cuarzos",
            image: "cursoLimpiezaCristales",
            price: "$2,500 MXN",
            description: "Profundiza en el conocimiento de la cristaloterapia. Aprende a crear rejillas, elixires y terapias completas de sanación.",
            tag: "Certificación"
        },
        {
            id: "taller-abundancia",
            title: "Manifestación y Abundancia",
            subtitle: "Rompe bloqueos y atrae prosperidad",
            image: "cursoAsciende",
            price: "$888 MXN",
            description: "Reprograma tu mente y energía para permitir el flujo infinito de la abundancia del universo en tu vida.",
            tag: "Taller"
        },
        {
            id: "curso-chakras",
            title: "Armonización de Chakras",
            subtitle: "Equilibra tu sistema energético",
            image: "cursoTallerChakras",
            price: "$1,500 MXN",
            description: "Conoce los 7 centros de energía principales, cómo diagnosticarlos y equilibrarlos para una salud óptima.",
            tag: "Bienestar"
        },
        {
            id: "curso-proteccion",
            title: "Protección Energética",
            subtitle: "Escudos y sellos para tu aura",
            image: "cursoSelloAura",
            price: "GRATIS",
            description: "Aprende técnicas esenciales para mantener tu energía limpia y protegida de influencias externas.",
            tag: "Gratuito"
        },
        {
            id: "formacion-tarot",
            title: "Lectura de Tarot Angelical",
            subtitle: "Interpreta los mensajes divinos",
            image: "tallerArcangeles",
            price: "$3,300 MXN",
            description: "Desarrolla tu intuición y aprende a leer el tarot desde una perspectiva de luz y guía angélica.",
            tag: "Nuevo"
        }
    ];

    const therapies = [
        {
            id: "terapia-reiki",
            name: "Sesión de Reiki Usui",
            description: "Canalización de energía vital universal para armonizar cuerpo, mente y espíritu. Reduce estrés y promueve la autosanación.",
            image: "therapyLimpiezaImage",
            price: "$800 MXN",
            duration: "60 min"
        },
        {
            id: "terapia-angeles",
            name: "Lectura de Oráculo Angelical",
            description: "Recibe mensajes claros y guía directa de tus ángeles guardianes para tus dudas actuales.",
            image: "therapySanacionAngelicalImage",
            price: "$1,200 MXN",
            duration: "45 min"
        },
        {
            id: "terapia-cuarzos",
            name: "Alineación con Cristales",
            description: "Colocación de cristales maestros en puntos energéticos para desbloquear y elevar tu vibración.",
            image: "therapyCamaCristalesImage",
            price: "$950 MXN",
            duration: "60 min"
        },
        {
            id: "terapia-regresion",
            name: "Regresión a Vidas Pasadas",
            description: "Viaje guiado a memorias del alma para sanar patrones kármicos y entender tu presente.",
            image: "therapyCanalizacionImage",
            price: "$1,800 MXN",
            duration: "90 min"
        },
        {
            id: "terapia-limpieza",
            name: "Limpieza Energética Profunda",
            description: "Liberación de lauras, parásitos energéticos y densidades del campo áurico.",
            image: "therapyBalanceChakrasImage",
            price: "$1,500 MXN",
            duration: "75 min"
        }
    ];

    const retreats = [
        {
            id: "retiro-tulum",
            title: "Renacer en Tulum",
            subtitle: "Conexión con la naturaleza y el ser",
            location: "Tulum, México",
            image: "meditationSpace",
            price: "$15,000 MXN",
            dates: "Noviembre 2026",
            description: "4 días de yoga, meditación y ceremonias frente al mar caribe. Incluye hospedaje y alimentos."
        },
        {
            id: "retiro-peru",
            title: "Montaña Sagrada Perú",
            subtitle: "Expedición a Machu Picchu",
            location: "Cusco, Perú",
            image: "heroCrystals",
            price: "$2,200 USD",
            dates: "Verano 2026",
            description: "Un viaje iniciático recorriendo los centros de poder de los Andes. Ceremonias ancestrales."
        },
        {
            id: "retiro-sedona",
            title: "Vórtices de Sedona",
            subtitle: "Activación multidimensional",
            location: "Sedona, AZ",
            image: "jorgeMeditating",
            price: "$1,800 USD",
            dates: "Otoño 2026",
            description: "Exploración de los vórtices energéticos, caminatas de poder y meditación bajo las estrellas."
        },
        {
            id: "retiro-tepoztlan",
            title: "Magia en Tepoztlán",
            subtitle: "Fin de semana de sanación",
            location: "Tepoztlán, Morelos",
            image: "ceremonySession",
            price: "$5,500 MXN",
            dates: "Próximamente",
            description: "Escapada rapida para reconectar. Temazcal, yoga y comida consciente."
        }
    ];

    // --- Output File Content ---

    const fileContent = `
// Auto-generated SEED data
// Generated on ${new Date().toISOString()}

// Import images
import meditationSpace from "@/assets/meditation-space.jpg";
import groupMeditation from "@/assets/group-meditation.jpg";
import heroCrystals from "@/assets/hero-crystals.jpg";
import ceremonySession from "@/assets/community-session.jpg";
import jorgeMeditating from "@/assets/jorge-meditating.jpg";

import therapyBalanceChakrasImage from "@/assets/terapia-balance-chakras.png";
import therapyCamaCristalesImage from "@/assets/terapia-cama-cristales.png";
import therapySanacionAngelicalImage from "@/assets/terapia-sanacion-angelical.jpg";
import therapyCanalizacionImage from "@/assets/terapia-canalizacion-seres-queridos.png";
import therapyLimpiezaImage from "@/assets/terapia-limpieza-energetica.jpg";

import cursoDespierta from "@/assets/curso-despierta-logo.png";
import cursoAsciende from "@/assets/curso-asciende-logo.png";
import cursoConecta from "@/assets/curso-conecta-logo.png";
import tallerArcangeles from "@/assets/taller-arcangeles.jpg";
import cursoLimpiezaCristales from "@/assets/curso-limpieza-cristales.webp";
import cursoProtegeEnergia from "@/assets/curso-protege-energia.webp";
import cursoTallerChakras from "@/assets/curso-taller-chakras.png";
import cursoSelloAura from "@/assets/curso-sello-aura.png";

// Helper to assign images to object string
const assignImage = (varName: any) => varName;

export const fullCategories = ${JSON.stringify(categories, null, 2)};

export const fullProducts = ${JSON.stringify(products, null, 2)};

export const fullCourses = [
${courses.map(c => `  {
    id: "${c.id}",
    title: "${c.title}",
    slug: "${c.id}",
    subtitle: "${c.subtitle}",
    image: ${c.image},
    author: "Claudia Lechuga",
    price: "${c.price}",
    published: true,
    description: "${c.description}",
    tag: "${c.tag}",
    tag_color: "bg-purple-100 text-purple-700",
    cta_text: "Ver detalles",
    cta_color: "bg-purple-600 hover:bg-purple-700",
    note: "Incluye acceso de por vida.",
    default_checkout_url: "#",
    use_whatsapp: true,
    includes: [],
    memberships: [],
    created_at: new Date().toISOString()
  }`).join(',\n')}
];

export const fullTherapies = [
${therapies.map(t => `  {
    id: "${t.id}",
    name: "${t.name}",
    slug: "${t.id}",
    description: "${t.description}",
    price: "${t.price}",
    image: ${t.image},
    duration: "${t.duration}",
    active: true,
    created_at: new Date().toISOString()
  }`).join(',\n')}
];

export const fullRetreats = [
${retreats.map(r => `  {
    id: "${r.id}",
    title: "${r.title}",
    slug: "${r.id}",
    subtitle: "${r.subtitle}",
    location: "${r.location}",
    dates: "${r.dates}",
    price: "${r.price}",
    image: ${r.image},
    description: "${r.description}",
    published: true,
    created_at: new Date().toISOString()
  }`).join(',\n')}
];
`;

    fs.writeFileSync(outputPath, fileContent);
    console.log(`Generated:
  - ${products.length} Products
  - ${categories.length} Categories
  - ${courses.length} Courses
  - ${therapies.length} Therapies
  - ${retreats.length} Retreats`);

} catch (err) {
    console.error("Error processing:", err);
}
