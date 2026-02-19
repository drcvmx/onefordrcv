// Datos de productos extraídos del catálogo - Solo productos activos

import amatistaImg from "@/assets/tienda/amatista.png";
import { publicStorageUrl } from "@/lib/publicStorageUrl";
import broncitaImg from "@/assets/tienda/broncita.jpg";
import calcitaAzulImg from "@/assets/tienda/calcita-azul.jpg";
import fucsitaImg from "@/assets/tienda/fucsita.webp";
import jaspeAmarilloImg from "@/assets/tienda/jaspe-amarillo.jpg";
import jaspeLeopardoImg from "@/assets/tienda/jaspe-leopardo.webp";
import labradoritaImg from "@/assets/tienda/labradorita.png";
import lapislazuliImg from "@/assets/tienda/lapislazuli.jpg";
import turmalinaNegraImg from "@/assets/tienda/turmalina-negra.webp";
import selenitaMielImg from "@/assets/tienda/selenita-miel.png";

// Nuevas imágenes de joyería
import pulseraCuentasCuarzoImg from "@/assets/tienda/pulsera-cuentas-cuarzo.png";
import gargantillaCirculoInfinitoImg from "@/assets/tienda/gargantilla-circulo-infinito.png";
import gargantillaAngelWingImg from "@/assets/tienda/gargantilla-angel-wing.png";
import dijeFlorVidaImg from "@/assets/tienda/dije-flor-vida.png";
import dijeColaBallenaImg from "@/assets/tienda/dije-cola-ballena.png";
import gargantillaTrianguloAventurinaImg from "@/assets/tienda/gargantilla-triangulo-aventurina.png";
import gargantillaAbanicoCuarzoImg from "@/assets/tienda/gargantilla-abanico-cuarzo.png";

// Segunda tanda de imágenes de joyería
import collarPuntaLabradoritaImg from "@/assets/tienda/collar-punta-labradorita.png";
import dijeHiloSedaCuarzoImg from "@/assets/tienda/dije-hilo-seda-cuarzo.png";
import gargantilla7LucerosImg from "@/assets/tienda/gargantilla-7-luceros.png";
import gargantillaSparkImg from "@/assets/tienda/gargantilla-spark.png";
import virgenConchaNacarImg from "@/assets/tienda/virgen-concha-nacar.png";
import gargantillaSacredGeometryImg from "@/assets/tienda/gargantilla-sacred-geometry.png";
import anilloCuarzoAgataImg from "@/assets/tienda/anillo-cuarzo-agata.png";

// Productos holísticos
import crystalMistPackImg from "@/assets/tienda/crystal-mist-pack.png";
import kitCuarzoChakrasImg from "@/assets/tienda/kit-cuarzo-chakras.png";
import anilloAceroCirconiaImg from "@/assets/tienda/anillo-acero-circonia.png";
import crystalBox2026Img from "@/assets/crystal-box-2026.png";
import joyeriaPortadaImg from "@/assets/tienda/joyeria-portada.png";
import cuarzosPortadaImg from "@/assets/tienda/cuarzos-portada.png";

export interface Product {
  id: string;
  name: string;
  price: string;
  image: string;
  badge?: string;
  description?: string;
}

export interface Collection {
  id: string;
  name: string;
  category: string;
  count: number;
  image: string;
  badge?: string;
  products: Product[];
}

// Cuarzos Sueltos - Productos activos
const cuarzosSueltos: Product[] = [
  { 
    id: "obsidiana-copo-de-nieve", 
    name: "Obsidiana Copo de Nieve", 
    price: "$65", 
    image: "https://cdn.shopify.com/s/files/1/0770/2590/2828/files/obsidiana_copo_de_nieve.webp?v=1760127789",
    description: "El copo de nieve es un mineraloide de Sanación reverenciado por las culturas ancestrales. Este cristal logra estabilizar el aura del usuario para asegurar una correcta interacción de las corrientes magnéticas y eléctricas. Propiedades: Estabilización del cuerpo etérico, arraigo y estabilidad, equilibrio entre fuerzas magnéticas y eléctricas, densificación de la energía espiritual en el plano físico."
  },
  { 
    id: "agatha-musgosa", 
    name: "Agatha Musgosa", 
    price: "$35", 
    image: "https://cdn.shopify.com/s/files/1/0770/2590/2828/files/Agata_Musgosa_2.webp?v=1760127674",
    description: "En tiempos de cambio, nuevos comienzos o etapas este cristal nos ayuda a transitar estas corrientes de vida. Propiedades: Estabilizante, acelera la recuperación física, promueve la esperanza y confianza, conecta con la naturaleza, ayuda con alergias, canaliza tu intuición para fines prácticos, fortalece los rasgos positivos de tu personalidad."
  },
  { 
    id: "aragonita", 
    name: "Aragonita", 
    price: "$250", 
    image: "https://cdn.shopify.com/s/files/1/0770/2590/2828/files/Aragonita_2.webp?v=1760127531",
    description: "La Aragonita es de los cristales más usados en la antigüedad para sintetizar la energía del sol. Te ayuda a conectar con el sol, asimilar la luz del sol y los rayos solares, arraigar energía. Ayuda a las mamás gestantes y lactantes, equilibra deficiencias de calcio, calma la mente, estabiliza los pensamientos y serena la mente después de eventos estresantes."
  },
  { 
    id: "jaspe-leopardo", 
    name: "Jaspe Leopardo (Ch/M)", 
    price: "$35 / $65", 
    image: jaspeLeopardoImg,
    description: "El Jaspe Leopardo estimula la habilidad neuronal para escuchar y recibir información relevante del entorno natural y energético. Facilita la lectura energética de lugares o espacios para decodificar la información contenida. Te asiste fortaleciendo tus habilidades intuitivas para leer a las personas y anticipar respuestas. A nivel físico aporta estamina, fuerza y seguridad. Disponible en tamaño Chico ($35) y Mediano ($65)."
  },
  { 
    id: "unakita", 
    name: "Unakita", 
    price: "$65", 
    image: "https://cdn.shopify.com/s/files/1/0770/2590/2828/files/unakita.webp?v=1760127380",
    description: "Si necesitas perdonar por heridas en tu camino evolutivo, la Unakita te ayuda a reconocer la complementariedad de la polaridad masculina y femenina. A nivel físico, ayuda a la corrección de la columna vertebral y a la alineación acompasada. Te ayuda a la mejor comprensión de las leyes Universales. Úsala para estudios metafísicos."
  },
  { 
    id: "jaspe-dalmata", 
    name: "Jaspe Dalmata", 
    price: "$65", 
    image: "https://cdn.shopify.com/s/files/1/0770/2590/2828/files/Jaspe_Dalmata.webp?v=1760127328",
    description: "Este cristal te enseña el valor de la lealtad y felicidad y a nivel físico te ayuda a sanar problemas de la piel. Propiedades: Alivia la inflamación y mejora la digestión, mejora la circulación, regulación de melamina, sanar cicatrices físicas y emocionales, fuerza para actuar y dejar de aplazar, aplaza la aparición de canas y arrugas."
  },
  { 
    id: "merlinita", 
    name: "Merlinita", 
    price: "$120", 
    image: "https://cdn.shopify.com/s/files/1/0770/2590/2828/files/merlinita-one-todos-somos-uno.webp?v=1759975057",
    description: "La Merlinita es conocida como la piedra del mago, combinando energías oscuras y claras para un equilibrio perfecto. Te ayuda a acceder a conocimientos ancestrales, despertar habilidades psíquicas y facilitar la conexión con guías espirituales. Ideal para meditación profunda y trabajo de sombra."
  },
  { 
    id: "lapislazuli", 
    name: "Lapislázuli (Ch/M)", 
    price: "$35 / $65", 
    image: lapislazuliImg,
    description: "El Lapislázuli es la piedra de la sabiduría y la verdad. Te ayuda a la protección física, conexión a tu intuición y equilibra la tiroides. Promueve la honestidad, la claridad mental y la comunicación efectiva. Es excelente para el desarrollo espiritual y la meditación. Disponible en tamaño Chico ($35) y Mediano ($65)."
  },
  { 
    id: "fucsita", 
    name: "Fucsita", 
    price: "$35", 
    image: fucsitaImg,
    description: "La Fucsita es conocida como la piedra del sanador, ayudando a canalizar energía curativa. Promueve la resiliencia emocional, ayuda a superar la codependencia y fomenta la independencia. Es excelente para el trabajo del corazón y el chakra cardíaco."
  },
  { 
    id: "cuarzo-ahumado", 
    name: "Cuarzo Ahumado", 
    price: "$65", 
    image: "https://cdn.shopify.com/s/files/1/0770/2590/2828/files/cuarzo-ahumado-one-todos-somos-uno-2.webp?v=1759969219",
    description: "El Cuarzo Ahumado es un poderoso cristal de protección y arraigo. Transmuta la energía negativa, alivia el estrés y la ansiedad. Conecta con la tierra, estabiliza las emociones y promueve el pensamiento práctico. Excelente para la protección física y psíquica."
  },
  { 
    id: "calcita-azul", 
    name: "Calcita Azul", 
    price: "$120", 
    image: calcitaAzulImg,
    description: "La Calcita Azul tiene la habilidad de enfriar la energía mental, deteniéndola para que puedas observar con claridad. Desarrolla la inteligencia emocional, estimula el 5º y 6º chakra, desarrolla la creatividad, relaja patrones mentales repetitivos, reduce la ansiedad y depresión, aumenta la confianza en ti mismo."
  },
  { 
    id: "calcita-amarilla", 
    name: "Calcita Amarilla", 
    price: "$80", 
    image: "https://cdn.shopify.com/s/files/1/0770/2590/2828/files/calcita-amarilla-one-todos-somos-uno.webp?v=1759965072",
    description: "A nivel mental, la Calcita Amarilla serena la mente y te asiste en el discernimiento y análisis mejorando tu memoria. Te ayuda a convertir tus ideas en acciones concretas. Es un cristal activo, como la energía del sol, acelerando tu crecimiento y expansión de conciencia. Gran poder espiritual conectándote con la alta conciencia."
  },
  { 
    id: "apatito-azul", 
    name: "Apatito Azul", 
    price: "$75", 
    image: "https://cdn.shopify.com/s/files/1/0770/2590/2828/files/apatito-azul-one-todos-somos-uno.webp?v=1759963196",
    description: "A nivel físico el Apatito Azul te ayuda a fortalecer tu sistema respiratorio llevando energía a esta parte de tu cuerpo. Ayuda a calmar la sed y equilibrar el elemento Agua. Cuando las emociones están en descontrol, ayuda a apaciguarlas. Libera apatía y melancolía, aumenta la conciencia y vincula con la guía espiritual."
  },
  { 
    id: "broncita", 
    name: "Broncita", 
    price: "$35", 
    image: broncitaImg,
    description: "La Broncita te ayuda a la integración lumínica del cuerpo físico, a cerrar ciclos, ayudarte a soltar. Restauración de estructura ósea. Ayuda a recordar viajes astrales. Cuando requieres permanecer enfocado en tus objetivos a pesar de los obstáculos, este cristal apoyará tus esfuerzos y te recordará mantener tu conexión a la tierra."
  },
  { 
    id: "turmalina-negra", 
    name: "Turmalina Negra (Ch/M/G)", 
    price: "$45 / $65 / $85", 
    image: turmalinaNegraImg,
    badge: "Favorito",
    description: "La Turmalina Negra es el cristal de protección por excelencia. Crea un escudo energético que repele y transmuta energías negativas. Arraiga tu energía, protege contra radiaciones electromagnéticas y es excelente para la protección psíquica. Ideal para empáticos y sanadores. Disponible en tamaño Chico ($45), Mediano ($65) y Grande ($85)."
  },
  { 
    id: "serpentina", 
    name: "Serpentina (Ch/M/G)", 
    price: "$45 / $65 / $85", 
    image: "https://cdn.shopify.com/s/files/1/0770/2590/2828/files/serpentina-one-todos-somos-uno.webp?v=1759979129",
    description: "La Serpentina es conocida como la piedra de la kundalini, ayudando a despertar esta energía vital. Promueve la sanación a nivel celular, limpia los chakras y abre nuevos caminos espirituales. Excelente para la meditación y el trabajo energético profundo. Disponible en tamaño Chico ($45), Mediano ($65) y Grande ($85)."
  },
  { 
    id: "jaspe-amarillo", 
    name: "Jaspe Amarillo (Ch/M/G)", 
    price: "$45 / $65 / $85", 
    image: jaspeAmarilloImg,
    description: "El Jaspe Amarillo es un cristal de protección que aporta energía positiva y estabilidad. Fortalece el plexo solar, aumenta la confianza y el poder personal. Es excelente para la digestión y el sistema endocrino. Promueve el optimismo y la alegría de vivir. Disponible en tamaño Chico ($45), Mediano ($65) y Grande ($85)."
  },
  { 
    id: "cornalina-naranja", 
    name: "Cornalina Naranja (Ch/M/G)", 
    price: "$45 / $65 / $85", 
    image: "https://cdn.shopify.com/s/files/1/0770/2590/2828/files/cornalina-naranja-1.webp?v=1758309257",
    description: "La Cornalina Naranja es la piedra de la vitalidad y la creatividad. Estimula el chakra sacro, aumenta la pasión y la motivación. Ayuda a superar la timidez, aumenta la fertilidad y es excelente para los artistas y creativos. Aporta coraje y poder personal. Disponible en tamaño Chico ($45), Mediano ($65) y Grande ($85)."
  },
  { 
    id: "amazonita", 
    name: "Amazonita", 
    price: "$75", 
    image: "https://cdn.shopify.com/s/files/1/0770/2590/2828/files/amazonita-one-todos-somos-1.webp?v=1759962124",
    description: "La Amazonita es la piedra de la esperanza y la comunicación. Calma el sistema nervioso, equilibra las energías masculinas y femeninas, y promueve la expresión honesta. Excelente para establecer límites saludables y comunicar tu verdad con compasión."
  },
  { 
    id: "sodalita", 
    name: "Sodalita", 
    price: "$80", 
    image: "https://cdn.shopify.com/s/files/1/0770/2590/2828/files/SODALITA.jpg?v=1751574154",
    description: "La Sodalita es la piedra del pensamiento lógico y la intuición. Estimula el tercer ojo, promueve la verdad y la comunicación, y ayuda a ordenar los pensamientos. Excelente para escritores, comunicadores y quienes buscan claridad mental."
  },
  { 
    id: "selenita", 
    name: "Selenita", 
    price: "$190", 
    image: "https://cdn.shopify.com/s/files/1/0770/2590/2828/files/selenita-corte.jpg?v=1751574129", 
    badge: "Nuevo",
    description: "La Selenita es conocida por sus propiedades purificadoras, ayudando a disolver energías negativas y a promover un ambiente sereno. Es ideal para limpiar tu energía. Utiliza la selenita en tus chakras personales de 20 a 30 min y experimenta la relajación y paz que brinda este cristal."
  },
  { 
    id: "pirita", 
    name: "Pirita", 
    price: "$55", 
    image: "https://cdn.shopify.com/s/files/1/0770/2590/2828/files/PIRITA1.jpg?v=1751574082",
    description: "La Pirita, conocida como el oro de los tontos, es en realidad un poderoso cristal de abundancia y protección. Atrae prosperidad, aumenta la fuerza de voluntad y ayuda a manifestar riqueza. También es excelente para la protección energética y física."
  },
  { 
    id: "labradorita", 
    name: "Labradorita", 
    price: "$35", 
    image: labradoritaImg,
    description: "La Labradorita es la piedra de la transformación y la magia. Protege el aura, eleva la conciencia y conecta con energías universales. Es excelente para el desarrollo de habilidades psíquicas y para quienes trabajan con sanación energética."
  },
  { 
    id: "granate", 
    name: "Granate", 
    price: "$35", 
    image: "https://cdn.shopify.com/s/files/1/0770/2590/2828/files/granate.png?v=1751573885",
    description: "El Granate es la piedra de la pasión y la vitalidad. Energiza el chakra raíz, aumenta la energía sexual y la creatividad. Promueve la devoción, el compromiso y es excelente para revitalizar relaciones y proyectos creativos."
  },
  { 
    id: "jaspe-rojo", 
    name: "Jaspe Rojo (Ch/M/G)", 
    price: "$45 / $65 / $85", 
    image: "https://cdn.shopify.com/s/files/1/0770/2590/2828/files/JASPE-ROJO.jpg?v=1751573873",
    description: "El Jaspe Rojo es la piedra de la resistencia y la fuerza. Aumenta la vitalidad, arraiga la energía y promueve la justicia. Es excelente para la circulación sanguínea y para quienes necesitan coraje para enfrentar desafíos. Disponible en tamaño Chico ($45), Mediano ($65) y Grande ($85)."
  },
  { 
    id: "hematita", 
    name: "Hematita", 
    price: "$35", 
    image: "https://cdn.shopify.com/s/files/1/0770/2590/2828/files/HEMATITA.jpg?v=1751573865",
    description: "La Hematita es la piedra del arraigo y la protección. Absorbe energías negativas, fortalece la conexión con la tierra y mejora la concentración. Es excelente para el sistema circulatorio y para mantener los pies en la tierra."
  },
  { 
    id: "fluorita", 
    name: "Fluorita", 
    price: "$89", 
    image: "https://cdn.shopify.com/s/files/1/0770/2590/2828/files/fluorita.png?v=1751573843",
    description: "La Fluorita es la piedra de la claridad mental y la concentración. Limpia y estabiliza el aura, absorbe energías negativas y promueve el pensamiento claro. Es excelente para estudiantes y quienes necesitan enfoque mental."
  },
  { 
    id: "diamante-herkimer", 
    name: "Diamante Herkimer", 
    price: "$370", 
    image: "https://cdn.shopify.com/s/files/1/0770/2590/2828/files/DIAMANTE-HERKIMER.jpg?v=1751573829", 
    badge: "Exclusivo",
    description: "El Diamante Herkimer es uno de los cristales de cuarzo más puros y poderosos. Amplifica la energía, facilita los sueños lúcidos y la proyección astral. Es excelente para la meditación profunda y para conectar con dimensiones superiores."
  },
  { 
    id: "danburita", 
    name: "Danburita", 
    price: "$200", 
    image: "https://cdn.shopify.com/s/files/1/0770/2590/2828/files/DANBURITA.jpg?v=1751573807",
    description: "La Danburita es la piedra del amor angélico. Facilita la conexión con ángeles y guías espirituales, promueve la paz interior y abre el chakra del corazón. Es excelente para la sanación emocional y el desarrollo espiritual."
  },
  { 
    id: "calcita-verde", 
    name: "Calcita Verde", 
    price: "$80", 
    image: "https://cdn.shopify.com/s/files/1/0770/2590/2828/files/calcita-verde-one-todos-somos-uno-3.webp?v=1760041716",
    description: "La Calcita Verde es la piedra de la renovación y la abundancia. Estimula el chakra del corazón, promueve la compasión y ayuda a liberar viejos patrones. Es excelente para la prosperidad financiera y el crecimiento personal."
  },
  { 
    id: "cuarzo-rosa", 
    name: "Cuarzo Rosa (Ch/M/G)", 
    price: "$45 / $65 / $85", 
    image: "https://cdn.shopify.com/s/files/1/0770/2590/2828/files/CUARZO-ROSA1.jpg?v=1751573770", 
    badge: "Bestseller",
    description: "El Cuarzo Rosa es la piedra del amor incondicional. Abre el chakra del corazón, promueve el amor propio y atrae relaciones amorosas. Es excelente para la sanación emocional, el perdón y la paz interior. Ideal para todo tipo de amor. Disponible en tamaño Chico ($45), Mediano ($65) y Grande ($85)."
  },
  { 
    id: "citrino", 
    name: "Citrino (Ch/M/G)", 
    price: "$45 / $65 / $85", 
    image: "https://cdn.shopify.com/s/files/1/0770/2590/2828/files/Citrino.webp?v=1751578413",
    description: "El Cuarzo Citrino te conecta con tu propio poder personal, con tu sol central, ayudándote a fortalecer tu autoestima. Te ayuda a reconocer que tu valor personal es único e irrepetible. Irradia una energía estimulante que revitaliza y energiza. Te ayuda a materializar tus necesidades materiales y atraer prosperidad y abundancia. Disponible en tamaño Chico ($45), Mediano ($65) y Grande ($85)."
  },
  { 
    id: "amatista", 
    name: "Amatista (Pulida/Bruto - Ch/M/G)", 
    price: "$45 / $65 / $85", 
    image: amatistaImg,
    badge: "Favorito",
    description: "La Amatista es un cristal de alta vibración. Proporciona protección psíquica, purifica tu energía y te apoya en momentos de cambio y transformación. Promueve la claridad mental, la intuición y la conexión espiritual. Ideal para meditación y sueños. Disponible en presentación Pulida o en Bruto, en tamaños Chico ($45), Mediano ($65) y Grande ($85)."
  },
  { 
    id: "aguamarina", 
    name: "Aguamarina", 
    price: "$150", 
    image: "https://cdn.shopify.com/s/files/1/0770/2590/2828/files/AGUAMARINA.jpg?v=1751573441",
    description: "La Aguamarina es la piedra de la calma y la comunicación. Serena la mente, reduce el estrés y facilita la expresión clara. Es excelente para viajeros, comunicadores y quienes buscan paz interior y armonía en sus relaciones."
  },
];

// Esculturas - Piezas decorativas y de colección
const esculturas: Product[] = [
  { 
    id: "castillo-selenita", 
    name: "Castillo Selenita", 
    price: "$330", 
    image: "https://cdn.shopify.com/s/files/1/0770/2590/2828/files/castillo-selenita-ch-one-todos-somos-uno.webp?v=1760052985",
    description: "Esta formación natural de Selenita es de una belleza indescriptible. Es como tener una vela encendida iluminando tus espacios, aportando bienestar, paz y tranquilidad. La selenita tiene una de las vibraciones más altas de todos los minerales, excelente para meditación o trabajo espiritual."
  },
  { 
    id: "escultura-selenita-miel", 
    name: "Escultura Selenita Miel", 
    price: "$450", 
    image: "https://lh3.googleusercontent.com/d/1xJj0DyyOQI4BApyq4EvSHDqTB6WUr-jB",
    description: "La Escultura Selenita Miel es un faro de luz y serenidad, ideal para purificar tu entorno y promover la paz interior. Este hermoso elemento está hecho de selenita, una piedra conocida por su capacidad para limpiar energías negativas y crear un ambiente de calma. La selenita también estimula la claridad mental, ayudando a enfocar la mente en momentos de meditación y reflexión. Al ser un mineral que no necesita limpieza, se convierte en una pieza práctica y efectiva para mantener la armonía en tu espacio. Su base de madera añade un toque natural, convirtiéndola en un complemento estético y funcional. Medidas: 10 cm y 420 gr. PIEZA ÚNICA."
  },
  { 
    id: "escultura-drusa-amatista-hierro", 
    name: "Escultura Drusa de Amatista base Hierro", 
    price: "$6,500", 
    image: "https://lh3.googleusercontent.com/d/1Hr3gs8Yvp3ZEJgdFlGZ1exmTbPdEPsuo", 
    badge: "Exclusivo",
    description: "La escultura de amatista en base de hierro es una obra maestra que combina la belleza estética con la profundidad espiritual. Este arte contemporáneo presenta la espléndida amatista, cuyos matices oscilan entre suaves tonos lavanda y vibrantes púrpuras intensos, ofreciendo una experiencia visual cautivadora. Cada escultura es única, ya que la naturaleza ha moldeado cada cristal. La amatista es reconocida por sus potentes propiedades metafísicas. Considerada una de las piedras más espirituales, actúa como un escudo contra la energía negativa, transformando la vibración de tu entorno en uno de paz y armonía."
  },
  { 
    id: "escultura-drusa-amatista-piedra", 
    name: "Escultura Drusa Amatista base Piedra", 
    price: "$1,300 - $2,300", 
    image: "https://lh3.googleusercontent.com/d/1qn8qFlIdW7nRY_I1KOB-mHYb6VBhatO3",
    badge: "Nuevo",
    description: "Esta escultura de amatista en piedra es una muestra sublime de la belleza natural de esta gema. Proveniente de Brasil, la calidad de esta escultura es de primera. La amatista es reconocida por sus propiedades de purificación energética, limpiando los espacios donde se coloca no sólo de radiación electromagnética, sino de negatividad. Su profundo color morado vibrante no solo es visualmente impactante, sino que también infunde un sentido de calma y claridad a tu entorno. Disponible en variantes de diferentes tamaños y precios."
  },
  { 
    id: "laja-agata-cafe-delgada", 
    name: "Laja de Ágata Café Delgada", 
    price: "$600", 
    image: "https://lh3.googleusercontent.com/d/1MEIghUDZgo_fzoPMewKtqWMLTbMGwHGF",
    description: "La Laja Ágata Café Delgada es un talismán de equilibrio emocional, conocida por su capacidad para liberar bloqueos y atraer energía positiva. La ágata es famosa por fomentar la calma y la estabilidad, lo que la convierte en una adición valiosa a cualquier colección de cristales. Colócala en tu espacio de trabajo o meditación para disfrutar de sus propiedades protectoras. Su forma y color únicos aportan un toque estético que complementa la decoración de cualquier ambiente. PIEZA ÚNICA."
  },
  { 
    id: "escultura-laja-fluorita", 
    name: "Escultura Laja de Fluorita", 
    price: "$950", 
    image: "https://lh3.googleusercontent.com/d/1EdG8Ma4h4Xn6mOhENNrZwwkcMC-z4S-e",
    description: "La Laja Fluorita es una pieza impresionante que aporta belleza a tu espacio y es conocida por sus propiedades energéticas. La fluorita ayuda a la claridad mental y a la concentración, siendo ideal para aquellos que buscan un enfoque más claro en sus actividades diarias. Incluye base tripié acrílico transparente plegable. Medidas: 22 cm. PIEZA ÚNICA."
  },
  { 
    id: "escultura-cuarzo-rosa-bruto", 
    name: "Escultura Cuarzo Rosa Bruto Base Madera", 
    price: "$1,900", 
    image: "https://lh3.googleusercontent.com/d/1QvaCbzT64-rUPzNG68x0nv-uKf6CJE0T",
    description: "Esta escultura presenta el cuarzo rosa en su forma más natural y auténtica - en bruto. El Cuarzo Rosa Rústico es la piedra del amor y la compasión. Físicamente, se asocia con la sanación emocional y la apertura del corazón. Emocionalmente, fomenta la aceptación y el amor propio. Al ser rústico, significa que el cuarzo se presenta en su forma auténtica, directamente de la Tierra sin pulir, lo que realza sus propiedades naturales. La base de madera añade un elemento orgánico que complementa perfectamente la suavidad y calidez del cuarzo rosa. PIEZA ÚNICA."
  },
  { 
    id: "punta-cuarzo-rosa-brasil", 
    name: "Punta Cuarzo Rosa Brasil", 
    price: "$850", 
    image: "https://lh3.googleusercontent.com/d/1hmrpgAdN3IJizqehuMwpd9VcTHDcORuC",
    description: "La punta de cuarzo rosa es una gema excepcional que irradia amor y compasión. Conocida como la piedra del corazón, su suave energía promueve la paz interior y el amor propio, creando un ambiente de calidez y armonía. Ideal para quienes buscan sanar heridas emocionales, esta punta es el aliado perfecto para abrir tu corazón a nuevas relaciones y fortalecer las existentes. Utiliza esta piedra para meditar o para prácticas energéticas. PIEZA ÚNICA."
  },
  { 
    id: "punta-cuarzo-lemuriano", 
    name: "Punta de Cuarzo Lemuriano", 
    price: "$500 - $1,000", 
    image: "https://lh3.googleusercontent.com/d/13AT0DFgPfFQ9vHNUgLT11JWX_JoT8obO",
    badge: "Exclusivo",
    description: "Las puntas de cuarzo lemuriano son cristales especiales y altamente valorados, reconocidos por sus propiedades únicas. Se caracterizan por tener 'códigos' o líneas horizontales en sus caras, que según la tradición espiritual, contienen información ancestral de la civilización lemuriana. Son herramientas poderosas para la meditación profunda, la conexión espiritual y el trabajo energético avanzado. Estos cuarzos son amplificadores de energía excepcionales y purificadores del entorno. PIEZA ÚNICA."
  },
  { 
    id: "punta-aventurina-verde-brasil", 
    name: "Punta Aventurina Verde Brasil", 
    price: "$850", 
    image: "https://lh3.googleusercontent.com/d/1BKehBPpW494YovOG2IJNupqCNagS4XY_",
    description: "La punta de aventurina verde, con sus encantadores matices, es un símbolo de prosperidad y buena suerte. Este cristal no solo es visualmente atractivo, sino que también es un poderoso catalizador para la renovación y la abundancia. Alivia el estrés y fomenta un sentido de calma, lo que la convierte en la compañera ideal para momentos de toma de decisiones importantes. Medidas: 7 x 2 cm. PIEZA ÚNICA."
  },
  { 
    id: "cuarzo-rosa-bruto-chunk", 
    name: "Cuarzo Rosa en Bruto (Chunk)", 
    price: "$350 - $759", 
    image: "https://lh3.googleusercontent.com/d/1aD0NFEnEQslzy2ioN36wyx5G0VTRiLBb",
    description: "El Cuarzo Rosa Rústico es la piedra del amor y la compasión. Físicamente, se asocia con la sanación emocional y la apertura del corazón. Emocionalmente, fomenta la aceptación y el amor propio. Al ser rústico, significa que el cuarzo se presenta en su forma auténtica, directamente de la Tierra sin pulir, lo que realza sus propiedades naturales. Este formato 'chunk' (fragmento) mantiene la energía pura y potente del cristal en su estado natural. PIEZA ÚNICA."
  },
  // === NUEVAS ESCULTURAS ===
  { 
    id: "escultura-turmalina-negra", 
    name: "Escultura Turmalina Negra", 
    price: "$2,600", 
    image: "https://lh3.googleusercontent.com/d/1rXv1vtifgMvYwRW3O4qWdBihyaukztCR",
    badge: "Exclusivo",
    description: "La Turmalina Negra es una de las piedras de protección más poderosas que existen. Conocida por su capacidad excepcional para proteger contra energías negativas, radiación electromagnética y para promover la purificación energética profunda. La Turmalina Negra con Cuarzo Blanco Rústico es una poderosa combinación que protege contra energías negativas y promueve la purificación. Físicamente, ayuda en la eliminación de toxinas y mejora la salud general. Es indispensable para mantener espacios limpios energéticamente y como escudo protector personal. PIEZA ÚNICA."
  },
  { 
    id: "esfera-cuarzo", 
    name: "Esfera Cuarzo", 
    price: "$1,500 - $1,700", 
    image: "https://lh3.googleusercontent.com/d/1pzYbk37-yhNt8q1i336k9voD2uaHhrf-",
    description: "La esfera de cuarzo es una pieza de geometría perfecta que irradia energía en todas direcciones de manera uniforme. El cuarzo es el maestro sanador y amplificador de energía por excelencia. Con su capacidad para amplificar la energía y purificar el entorno, es el cristal perfecto para la meditación y la manifestación de intenciones. Las esferas son ideales para meditación, ya que su forma permite una distribución armónica de la energía en todas direcciones. Perfecta para colocar en el centro de rejillas de cristales o como punto focal en espacios de meditación y sanación. PIEZA ÚNICA."
  },
  { 
    id: "escultura-pirita-madera", 
    name: "Escultura Pirita base de Madera", 
    price: "$1,500", 
    image: "https://lh3.googleusercontent.com/d/1qMHTN9qHzl5-ovIlgUUajl7-gM8JgTUF",
    description: "La Pirita, conocida como el 'oro de los tontos' por su brillo dorado metálico característico, es una piedra de abundancia, prosperidad y manifestación. A nivel físico, estimula la energía y la vitalidad del cuerpo. Mentalmente, promueve la confianza en uno mismo y la creatividad, convirtiéndose en un aliado poderoso para quienes buscan inspiración, éxito y lograr sus objetivos. Su energía vibrante atrae abundancia y prosperidad. La base de madera proporciona un contraste natural y orgánico que realza el brillo dorado de la pirita. Ideal para oficinas, espacios de trabajo y áreas donde se busca atraer éxito y abundancia. PIEZA ÚNICA."
  },
  { 
    id: "escultura-fluorita-chunk", 
    name: "Escultura Fluorita en Chunk", 
    price: "$350", 
    image: "https://lh3.googleusercontent.com/d/1OX9RIMFSXcMJFfWshFEaGotWnuvfTGis",
    description: "La Fluorita es conocida como la 'piedra del genio' por su capacidad excepcional para mejorar la concentración, claridad mental y toma de decisiones acertadas. Esta escultura presenta la fluorita en su forma natural de chunk (fragmento), mostrando sus hermosos colores naturales que pueden variar entre verde, púrpura, azul y transparente, creando un espectáculo visual único. La fluorita es especialmente eficaz para eliminar el estrés, las energías negativas y el desorden mental. La base de acrílico o madera permite apreciar la belleza completa del mineral. Perfecta para estudiantes, profesionales creativos, investigadores y cualquier persona que busque mejorar su enfoque mental. PIEZA ÚNICA."
  },
];

// Cuarzos adicionales (sin las esculturas que ahora tienen su propia categoría)
const cuarzosAdicionales: Product[] = [
  // OCULTO - Sin imagen: Laja Agatha Café Delgada - $600
  // OCULTO - Sin imagen: Lámpara Selenita - $1,800 (Exclusivo)
  { 
    id: "selenita-miel", 
    name: "Selenita Miel", 
    price: "$550", 
    image: selenitaMielImg,
    description: "La Selenita Miel es una variedad rara y hermosa de selenita. Combina las propiedades purificadoras de la selenita con la energía cálida y reconfortante del color miel. Ideal para espacios que necesitan calidez y limpieza energética."
  },
];

// Todos los cuarzos combinados (sueltos + adicionales, sin esculturas)
const allCuarzos: Product[] = [...cuarzosSueltos, ...cuarzosAdicionales];

// Productos Holísticos - Activos
// Productos sin imagen están comentados para referencia
const productosHolisticos: Product[] = [
  { 
    id: "pendulo-de-cuarzo", 
    name: "Péndulo de Cuarzo", 
    price: "$300", 
    image: "https://cdn.shopify.com/s/files/1/0770/2590/2828/files/pendulo-cuarzo-one-todos-somos-uno.webp?v=1760645315", 
    badge: "Bestseller",
    description: "Descubre el poder del Péndulo de Cuarzo, una herramienta mágica diseñada para guiarte en tu viaje de autoconocimiento y sanación. Este péndulo, hecho de cristal de cuarzo puro, es ideal tanto para principiantes como para practicantes avanzados en el arte de la radiestesia y la meditación. El cuarzo es conocido por su capacidad para amplificar y equilibrar la energía. Utiliza este péndulo para sintonizarte con tu intuición y recibir respuestas a tus preguntas más profundas."
  },
  // OCULTO - Sin imagen: Vela de Soya - $150
  // OCULTO - Sin imagen: Incienso Copal Negro Artesanal - $200
  // OCULTO - Sin imagen: Incienso Palo Santo con Cuarzo - $200
  // OCULTO - Sin imagen: Incienso Nag Champa - $100
  // OCULTO - Sin imagen: Aceite Crystal Oil SACRED UNION - $390
  // OCULTO - Sin imagen: Aceite Crystal Oil MOON GODDESS - $390
  // OCULTO - Sin imagen: Aceite Crystal Oil MEDITATION - $390
  // OCULTO - Sin imagen: Aceite Crystal Oil MAGDALA - $390
  // OCULTO - Sin imagen: Aceite Crystal Oil GODDESS - $390
  // OCULTO - Sin imagen: Aceite Crystal Oil ABUNDANCIA - $390
  { 
    id: "sales-love-bath", 
    name: "Sales Love Bath", 
    price: "$250", 
    image: "https://cdn.shopify.com/s/files/1/0770/2590/2828/files/sales-limpieza-one-todos-somos-uno-2.webp?v=1761780830",
    description: "LOVE BATH Welcome Love! Apapacha tu mente, cuerpo y corazón con un delicioso baño de pies con sales curativas y cuarzos energetizados. Fusionan aromaterapia y cristaloterapia para crear una experiencia única. Contiene sales minerales, citrino vibrado y aceite esencial de Neroli."
  },
  { 
    id: "sales-purify-bath", 
    name: "Sales Purify Bath", 
    price: "$250", 
    image: "https://cdn.shopify.com/s/files/1/0770/2590/2828/files/sales-limpieza-one-todos-somos-uno-3.webp?v=1761780863",
    description: "Welcome wellness! Libera las toxinas de tu cuerpo con estas sales curativas con cuarzos verdes energetizados. Purifica tu mente, cuerpo y espíritu soltando la ansiedad y depresión con el delicioso olor de la bergamota. Fusiona aromaterapia y cristaloterapia."
  },
  { 
    id: "sales-energize-bath", 
    name: "Sales Energize Bath", 
    price: "$250", 
    image: "https://cdn.shopify.com/s/files/1/0770/2590/2828/files/sales-limpieza-one-todos-somos-uno-1.webp?v=1761780789",
    description: "ENERGIZE BATH Welcome Power! Estas sales curativas te ayudarán a sentirte con más energía, el magnesio ayuda a tu cuerpo a producir serotonina. El aceite esencial de Neroli te llenará de vigor, energía y alegría. Activa tu energía con este ritual."
  },
  // OCULTO - Sin imagen: Sales Relax Bath - $250
  { 
    id: "crystal-mist-pack", 
    name: "Crystal Mist Pack", 
    price: "$1,400", 
    image: crystalMistPackImg, 
    badge: "Bestseller",
    description: "Set de los 4 Spray Crystal Mist, armonizadores energéticos que combinan fórmulas únicas de Cristaloterapia y Aromaterapia. Incluye: Abundancia (citrino), Amor (cuarzo rosa), Paz (obsidiana y cuarzo ahumado), Balance (amatista). Para armonizar y limpiar energéticamente tu casa y espacios."
  },
  { 
    id: "crystal-mist-paz", 
    name: "Crystal Mist Paz", 
    price: "$390", 
    image: "https://cdn.shopify.com/s/files/1/0770/2590/2828/files/crystal-mist-paz-todos-somos-uno.webp?v=1761780184",
    description: "Crystal Mist Paz combina obsidiana y cuarzo ahumado para crear un ambiente de paz y protección. Armoniza y limpia energéticamente tu casa, oficina y espacios vitales. Utilízalo antes de meditar, hacer yoga o dormir. Rocía, inhala lento y profundo, disfruta."
  },
  { 
    id: "crystal-mist-balance", 
    name: "Crystal Mist Balance", 
    price: "$390", 
    image: "https://cdn.shopify.com/s/files/1/0770/2590/2828/files/crystal-mist-balance-todos-somos-uno.webp?v=1761773044",
    description: "Crystal Mist Balance con amatista para equilibrar y armonizar tu energía. Combina cristaloterapia y aromaterapia para limpiar tu aura y crear un ambiente de paz. Perfecto para espacios de meditación, yoga o antes de dormir."
  },
  { 
    id: "crystal-mist-abundancia", 
    name: "Crystal Mist Abundancia", 
    price: "$390", 
    image: "https://cdn.shopify.com/s/files/1/0770/2590/2828/files/crystal-mist-abundancia-todos-somos-uno.webp?v=1761772842",
    description: "Crystal Mist Abundancia con citrino para atraer prosperidad y abundancia. Armonizador energético que combina cristaloterapia y aromaterapia. Utilízalo para manifestar tus intenciones de abundancia y elevar la vibración de tus espacios."
  },
  { 
    id: "crystal-mist-amor", 
    name: "Crystal Mist Amor", 
    price: "$390", 
    image: "https://cdn.shopify.com/s/files/1/0770/2590/2828/files/crystal-mist-amor-todos-somos-uno.webp?v=1761772734",
    description: "Crystal Mist Amor con cuarzo rosa para atraer y cultivar el amor. Armonizador energético que combina cristaloterapia y aromaterapia. Perfecto para abrir el corazón, atraer el amor y crear un ambiente romántico y amoroso."
  },
  { 
    id: "kit-cuarzo-chakras", 
    name: "Kit Cuarzo Chakras", 
    price: "$500", 
    image: kitCuarzoChakrasImg, 
    badge: "Nuevo",
    description: "Kit completo de 7 cuarzos correspondientes a cada chakra. Incluye canasta artesanal y guía de uso. Perfecto para equilibrar tus centros energéticos durante meditación o sesiones de sanación. Cada piedra está cuidadosamente seleccionada por su vibración."
  },
  { 
    id: "crystal-box-2026", 
    name: "Crystal Box 2026", 
    price: "$2,500", 
    image: crystalBox2026Img, 
    badge: "Edición Limitada",
    description: "12 meses · 12 cristales · 1 propósito: elevar tu frecuencia. Programa de acompañamiento energético anual con cristales, activaciones mensuales, pulsera kabbalística, herramientas de selenita y frasco de intenciones."
  },
];

// Joyería - Productos activos
// Productos sin imagen están comentados para referencia
const joyeria: Product[] = [
  // === NUEVOS PRODUCTOS CON IMAGEN ===
  { 
    id: "pulsera-cuentas-cuarzo", 
    name: "Pulsera Cuentas Cuarzo", 
    price: "$330 / $350", 
    image: pulseraCuentasCuarzoImg,
    badge: "Nuevo",
    description: "Pulsera de cuentas de cuarzo natural. Disponible en Cuarzo Rosa/LOVE, Cornalina y Amatista. Cada piedra aporta sus propiedades únicas: amor incondicional, vitalidad o protección espiritual. Tallas Chica ($330) y Grande ($350). Perfecta para uso diario y meditación."
  },
  { 
    id: "gargantilla-circulo-infinito", 
    name: "Gargantilla Círculo Infinito", 
    price: "$450", 
    image: gargantillaCirculoInfinitoImg,
    description: "Elegante gargantilla con dije circular de cuarzo. Disponible en Amatista, Cuarzo Blanco y Cuarzo Ahumado. El círculo simboliza la eternidad y la unidad. Cadena en chapa de oro. Pieza versátil que complementa cualquier atuendo."
  },
  { 
    id: "gargantilla-angel-wing", 
    name: "Gargantilla Angel Wing", 
    price: "$430", 
    image: gargantillaAngelWingImg,
    badge: "Nuevo",
    description: "Gargantilla con dije de ala de ángel y cristal de cuarzo Ágata. Usa esta pieza para conectar con tu Ángel de la Guarda y sentir su protección divina. Cadena en chapa de oro. Viene en empaque especial para regalo."
  },
  { 
    id: "dije-flor-vida", 
    name: "Dije Flor de la Vida", 
    price: "$350", 
    image: dijeFlorVidaImg,
    badge: "Favorito",
    description: "Dije con el símbolo sagrado de la Flor de la Vida en chapa de oro. Este patrón geométrico representa la creación y la interconexión de toda la vida. Atrae armonía, protección y eleva tu vibración energética."
  },
  { 
    id: "dije-cola-ballena", 
    name: "Dije Cola de Ballena", 
    price: "$350", 
    image: dijeColaBallenaImg,
    description: "Dije en forma de cola de ballena en chapa de oro. La ballena simboliza la sabiduría ancestral, la intuición profunda y la conexión con el océano de emociones. Incluye cadena de doble nivel para un look único."
  },
  { 
    id: "gargantilla-triangulo-aventurina", 
    name: "Gargantilla Triángulo Aventurina Verde Lucky Charm", 
    price: "$450", 
    image: gargantillaTrianguloAventurinaImg,
    badge: "Favorito",
    description: "Choker de Cristal de Cuarzo. La Aventurina Verde es un cristal de buena suerte. Su energía te ayuda a mantener la salud física y vitalidad. Atrae prosperidad y oportunidades. Cadena disponible en chapa de oro."
  },
  { 
    id: "gargantilla-abanico-cuarzo", 
    name: "Gargantilla Abanico Cuarzo", 
    price: "$490", 
    image: gargantillaAbanicoCuarzoImg,
    description: "Hermosa gargantilla con dije de cuarzo en forma de abanico o media luna. Piedra natural semi-preciosa que aporta energía de sanación y equilibrio. Cadena en chapa de oro. Pieza artesanal única."
  },
  // === PRODUCTOS EXISTENTES ===
  { 
    id: "angel-wing-dije", 
    name: "Angel Wing", 
    price: "$190", 
    image: "https://cdn.shopify.com/s/files/1/0770/2590/2828/files/Angel-Wing.png?v=1751577166",
    description: "Dije Ala de Ángel y cristal de cuarzo. Usa esta Angel Wing para conectar y llamar a tu Ángel de la Guarda. Disponible en cuarzo rosa, amatista, ágatha y cornalina naranja. Escoge el cristal que tú quieras o deja que tu ángel de la guarda lo escoja por ti."
  },
  { 
    id: "pulsera-hilo-rojo", 
    name: "Pulsera Hilo Rojo Protección", 
    price: "$200", 
    image: "https://cdn.shopify.com/s/files/1/0770/2590/2828/files/Pulsera-Hilo-Rojo-De-Proteccion.png?v=1751575998",
    description: "Descubre la Pulsera de Protección, una fusión única que combina la sabiduría ancestral de la Kabbalah con la energía poderosa de cristales y piedras naturales. Esta pulsera no sólo es un accesorio, sino un amuleto que te aporta protección energética."
  },
  // === SEGUNDA TANDA DE PRODUCTOS CON IMAGEN ===
  { 
    id: "collar-punta-labradorita", 
    name: "Collar Punta de Cuarzo Labradorita", 
    price: "$590", 
    image: collarPuntaLabradoritaImg,
    badge: "Nuevo",
    description: "Elegante collar con punta de Labradorita natural engarzada en oro. La Labradorita protege el aura, eleva la conciencia y conecta con energías universales. Pieza única para quienes buscan transformación y magia en su vida."
  },
  { 
    id: "dije-hilo-seda-cuarzo", 
    name: "Dije Hilo Seda y Cuarzo", 
    price: "$500", 
    image: dijeHiloSedaCuarzoImg,
    description: "Delicado dije con cristal de cuarzo natural en cordón de seda. Disponible en Piedra Sol, Cuarzo Rosa, Cuarzo Blanco y más. Cada piedra aporta sus propiedades energéticas únicas. Ideal para uso diario."
  },
  { 
    id: "gargantilla-7-luceros", 
    name: "Gargantilla 7 Luceros", 
    price: "$390", 
    image: gargantilla7LucerosImg,
    badge: "Favorito",
    description: "Hermosa gargantilla con 7 perlas o piedras que representan los 7 luceros celestiales. Disponible en Perla, Amatista y Turmalina. Cadena en chapa de oro. Simboliza la luz y guía divina."
  },
  { 
    id: "gargantilla-spark", 
    name: "Gargantilla Spark", 
    price: "$450", 
    image: gargantillaSparkImg,
    description: "Gargantilla con dije cuadrado de cuarzo facetado. Disponible en Cuarzo Ahumado, Unakita y Cuarzo Rosa. El corte facetado crea destellos de luz. Cadena en chapa de oro con diseño moderno."
  },
  { 
    id: "virgen-concha-nacar", 
    name: "Virgen Concha Nácar", 
    price: "$430", 
    image: virgenConchaNacarImg,
    badge: "Exclusivo",
    description: "Hermoso dije de la Virgen de Guadalupe tallado en concha nácar con chapa de oro. Pieza artesanal única que combina devoción y elegancia. Cadena incluida. Perfecta para regalo especial."
  },
  { 
    id: "gargantilla-sacred-geometry", 
    name: "Gargantilla Sacred Geometry Cuarzo", 
    price: "$470", 
    image: gargantillaSacredGeometryImg,
    description: "Gargantilla con dije de cuarzo cristal y geometría sagrada. La forma del cristal natural amplifica tu energía y claridad mental. Cadena en chapa de oro. Para quienes buscan conexión espiritual."
  },
  { 
    id: "anillo-cuarzo-agata", 
    name: "Anillo Cuarzo Ágata", 
    price: "$190", 
    image: anilloCuarzoAgataImg,
    description: "Anillo de ágata natural en tonos dorados y naranjas. El ágata aporta estabilidad, protección y equilibrio emocional. Disponible en talla 6. Pieza única tallada a mano."
  },
  { 
    id: "anillo-acero-circonia", 
    name: "Anillo Acero Inoxidable y Circonia", 
    price: "$390", 
    image: anilloAceroCirconiaImg,
    badge: "Nuevo",
    description: "Elegante anillo de acero inoxidable con piedras de circonia. Diseño moderno y sofisticado. Hipoalergénico y resistente al agua. Perfecto para uso diario o ocasiones especiales."
  },
  { 
    id: "gargantilla-cubo-cuarzo-blanco", 
    name: "Gargantilla Cubo Cuarzo Blanco", 
    price: "$450", 
    image: "https://lh3.googleusercontent.com/d/14SCx4u1x69hGVBnilBC_clcRHH4RHRAP",
    description: "Conocido por sus propiedades purificadoras, el cuarzo blanco actúa como un amplificador de energía. Su claridad y brillo te ayudan a encontrar serenidad y equilibrio, convirtiéndolo en un compañero ideal para la meditación. Medida: 38 cm | Material: Chapa de oro. Cada cuarzo es único, porque viene de Gaia, Madre Tierra, por lo que la tonalidad de la piedra puede variar."
  },
  // === PRODUCTOS SIN IMAGEN (OCULTOS) ===
  // JOYERÍA:
  // - Pulsera Hilo Rojo Kabhalista
  // - Dije 7 Chakras
  // - Pulsera Ojo de Tigre I AM CONFIDENCE - $330
  // - Gargantilla Círculo Cuarzo Granate - $770
  // - Gargantilla Círculo Vitalidad Coral - $490
  // - Gargantilla Cubo Sabiduría Lápiz - $450
  // - Gargantilla Cubo Claridad Cristalina - $450
  // - Gargantilla Círculo Transformación Amatista - $470
  // - Gargantilla Esfera Estabilidad Ágata - $450
  // - Gargantilla Óvalo Comunicación Turquesa - $470
  // - Gargantilla Círculo Amor Rodonita - $470
];

// Colecciones organizadas por categoría (4 colecciones)
export const collections: Collection[] = [
  {
    id: "cuarzos",
    name: "Cuarzos",
    category: "cuarzos",
    count: allCuarzos.length,
    image: cuarzosPortadaImg,
    badge: "Bestseller",
    products: allCuarzos,
  },
  {
    id: "esculturas",
    name: "Esculturas",
    category: "esculturas",
    count: esculturas.length,
    image: "https://cdn.shopify.com/s/files/1/0770/2590/2828/files/OSU-HiRes-124.webp?v=1763671799",
    badge: "Exclusivo",
    products: esculturas,
  },
  {
    id: "holisticos",
    name: "Herramientas Holísticas",
    category: "holisticos",
    count: productosHolisticos.length,
    image: "https://cdn.shopify.com/s/files/1/0770/2590/2828/files/crystal-myst-kit.png?v=1751576636",
    badge: "Favorito",
    products: productosHolisticos,
  },
  {
    id: "joyeria-sagrada",
    name: "Joyería Sagrada",
    category: "joyeria",
    count: joyeria.length,
    image: joyeriaPortadaImg,
    badge: "Nuevo",
    products: joyeria,
  },
];

// Categorías del menú
export const categories = [
  { id: "all", name: "Todas" },
  { id: "cuarzos", name: "Cuarzos" },
  { id: "esculturas", name: "Esculturas" },
  { id: "holisticos", name: "Holísticos" },
  { id: "joyeria", name: "Joyería" },
];

// Estilos de badges
export const badgeStyles: Record<string, string> = {
  Bestseller: "bg-primary/10 text-primary border-primary/20",
  Nuevo: "bg-accent/10 text-accent border-accent/30",
  Favorito: "bg-purple-light/20 text-purple-dark border-purple-light/30",
  Exclusivo: "bg-gold/15 text-gold border-gold/30",
};
