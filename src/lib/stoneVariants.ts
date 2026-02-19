// Utility for products with stone (piedra) variants and size options

export interface StoneVariant {
  id: string;
  name: string;
  image: string;
}

export interface SizeOption {
  size: string;
  label: string;
  price: number;
  priceFormatted: string;
}

export interface ProductStoneVariants {
  hasStoneVariants: boolean;
  stones: StoneVariant[];
  sizes: SizeOption[];
}

// Products with stone variants configuration
// Using lh3.googleusercontent.com format for reliable Google Drive image loading
export const STONE_VARIANT_PRODUCTS: Record<string, ProductStoneVariants> = {
  "pulsera-cuentas-cuarzo": {
    hasStoneVariants: true,
    stones: [
      {
        id: "cuarzo-rosa",
        name: "Cuarzo Rosa / LOVE",
        image: "https://lh3.googleusercontent.com/d/16l-ZJZWErqWLPHsRJIF62k-K6FXw6ina",
      },
      {
        id: "cornalina",
        name: "Cornalina",
        image: "https://lh3.googleusercontent.com/d/19Ked9L7ThBCOsPQue9o0t2Z2mSQxshgq",
      },
      {
        id: "amatista",
        name: "Amatista",
        image: "https://lh3.googleusercontent.com/d/13MTKMX9qk1v1ij9ZS3F3w5AgD-AopTbt",
      },
    ],
    sizes: [
      { size: "Ch", label: "Chica", price: 330, priceFormatted: "$330" },
      { size: "G", label: "Grande", price: 350, priceFormatted: "$350" },
    ],
  },
  "gargantilla-circulo-infinito": {
    hasStoneVariants: true,
    stones: [
      {
        id: "amatista",
        name: "Amatista",
        image: "https://lh3.googleusercontent.com/d/1Wx9qhiSVheMymQ5_G8CJJEh7oPCUXrYh",
      },
      {
        id: "cuarzo-blanco",
        name: "Cuarzo Blanco",
        image: "https://lh3.googleusercontent.com/d/1aS3eSdbylPp541xFdDzJi1-y8Tk2NyS7",
      },
      {
        id: "cuarzo-ahumado",
        name: "Cuarzo Ahumado",
        image: "https://lh3.googleusercontent.com/d/1cpmo3_hsgZ9RKUL7zaktO3WmKjtumbyS",
      },
    ],
    sizes: [
      { size: "unico", label: "Talla Única", price: 450, priceFormatted: "$450" },
    ],
  },
  "gargantilla-abanico-cuarzo": {
    hasStoneVariants: true,
    stones: [
      {
        id: "piedra-sol",
        name: "Piedra del Sol",
        image: "https://lh3.googleusercontent.com/d/1yIxFcY-4Svo4WdYTHHxIO9PJSuuSkeC8",
      },
      {
        id: "piedra-luna",
        name: "Piedra Luna",
        image: "https://lh3.googleusercontent.com/d/1buwXDm854y0n7XxDqhqZf_HpCiBaka_f",
      },
      {
        id: "lapislazuli",
        name: "Lapislázuli",
        image: "https://lh3.googleusercontent.com/d/1e_LPn8ZXMwvOs_28EbLmfRZ1_mTaykYN",
      },
      {
        id: "aventurina-verde",
        name: "Aventurina Verde",
        image: "https://lh3.googleusercontent.com/d/1US7se43DsB-CD5Quag65shIESiPjdkO0",
      },
    ],
    sizes: [
      { size: "unico", label: "Talla Única", price: 490, priceFormatted: "$490" },
    ],
  },
  "pulsera-hilo-rojo": {
    hasStoneVariants: true,
    stones: [
      {
        id: "cuarzo-rosa",
        name: "Cuarzo Rosa",
        image: "https://lh3.googleusercontent.com/d/1yFF_LgNvuNT3yDml-_elzT8eezCPZ3hZ",
      },
      {
        id: "lapislazuli",
        name: "Lapislázuli",
        image: "https://lh3.googleusercontent.com/d/19QpAWot2k18hsxyM_vXjg1ocRCsuBCs4",
      },
      {
        id: "granate",
        name: "Granate",
        image: "https://lh3.googleusercontent.com/d/1LQwZEoMYmDu0BLf8bXZTiZi2ypewYHag",
      },
      {
        id: "ojo-tigre-aventurina",
        name: "Ojo Tigre y Aventurina Verde",
        image: "https://lh3.googleusercontent.com/d/1xgJboIDnwCcIwxr2pgBRm2y4HZN_p5ei",
      },
    ],
    sizes: [
      { size: "unico", label: "Talla Única", price: 200, priceFormatted: "$200" },
    ],
  },
  "angel-wing-dije": {
    hasStoneVariants: true,
    stones: [
      {
        id: "cuarzo-rosa",
        name: "Cuarzo Rosa",
        image: "https://lh3.googleusercontent.com/d/1jCz3kIc7sAB0ZuFSiWXgX8gN4ZAVSyhI",
      },
      {
        id: "agatha",
        name: "Ágata",
        image: "https://lh3.googleusercontent.com/d/1N24oFRMoOtjeSLtEz56TzNHV1kL09au-",
      },
    ],
    sizes: [
      { size: "unico", label: "Talla Única", price: 190, priceFormatted: "$190" },
    ],
  },
  "dije-hilo-seda-cuarzo": {
    hasStoneVariants: true,
    stones: [
      {
        id: "piedra-sol",
        name: "Piedra Sol",
        image: "https://lh3.googleusercontent.com/d/1Kvm5n-F4csifJE6FpJwXjd0tAFQXGT2k",
      },
      {
        id: "cuarzo-rosa",
        name: "Cuarzo Rosa",
        image: "https://lh3.googleusercontent.com/d/1kJNx3ro8TKhZh6NU4zef801zmSwSjMzO",
      },
      {
        id: "cuarzo-turmalinado",
        name: "Cuarzo Turmalinado",
        image: "https://lh3.googleusercontent.com/d/1vWEjbXkrqyZ_dtgXYlgUxYyaJSTQ1Z3k",
      },
      {
        id: "jade-limon",
        name: "Jade Limón",
        image: "https://lh3.googleusercontent.com/d/1If37BjOp1_CmPUU_RRE_gaFSEWE6n4vZ",
      },
      {
        id: "perla",
        name: "Perla",
        image: "https://lh3.googleusercontent.com/d/1qUNxLWaM85rvgqcG69hAGmTfvNGUEQB5",
      },
    ],
    sizes: [
      { size: "unico", label: "Talla Única", price: 500, priceFormatted: "$500" },
    ],
  },
  "gargantilla-7-luceros": {
    hasStoneVariants: true,
    stones: [
      {
        id: "perla",
        name: "Perla",
        image: "https://lh3.googleusercontent.com/d/1s6jxEWX7De5rG8rpZeN5oXh_EaDF8bnl",
      },
      {
        id: "amatista",
        name: "Amatista",
        image: "https://lh3.googleusercontent.com/d/1u-HuqOBfglwQFn6pBnCmaC1LyaJs43UA",
      },
      {
        id: "turmalina-sandia",
        name: "Turmalina Sandía",
        image: "https://lh3.googleusercontent.com/d/1JbeTUcPyasLcyhPkf7zwAjHw6NMAXn4A",
      },
    ],
    sizes: [
      { size: "unico", label: "Talla Única", price: 390, priceFormatted: "$390" },
    ],
  },
  "gargantilla-spark": {
    hasStoneVariants: true,
    stones: [
      {
        id: "cuarzo-ahumado",
        name: "Cuarzo Ahumado",
        image: "https://lh3.googleusercontent.com/d/1onpdIv-IcPo5Cm5X0VQOOsb6HbnQjazK",
      },
      {
        id: "unakita",
        name: "Unakita",
        image: "https://lh3.googleusercontent.com/d/1Xf29HIO2b4K-NyrUVJACpNMTnNHy8y9s",
      },
      {
        id: "cuarzo-rosa",
        name: "Cuarzo Rosa",
        image: "https://lh3.googleusercontent.com/d/1uC08rrgNrYNL4Mp5UXzRvVwzNQWMToSL",
      },
    ],
    sizes: [
      { size: "unico", label: "Talla Única", price: 450, priceFormatted: "$450" },
    ],
  },
  "virgen-concha-nacar": {
    hasStoneVariants: true,
    stones: [
      {
        id: "concha-nacar",
        name: "Concha Nácar",
        image: "https://lh3.googleusercontent.com/d/1GLFnOBpgpyFjCVarMT_NY8Q3eerW7Qib",
      },
      {
        id: "chapa-oro-virgen-carmen",
        name: "Chapa Oro / Virgen del Carmen",
        image: "https://lh3.googleusercontent.com/d/1Ni_feNN8ouD4Nih-uWudD4ylBXv_ZVid",
      },
    ],
    sizes: [
      { size: "unico", label: "Talla Única", price: 430, priceFormatted: "$430" },
    ],
  },
  "gargantilla-sacred-geometry": {
    hasStoneVariants: true,
    stones: [
      {
        id: "gota-cuarzo-rosa",
        name: "Gota Cuarzo Rosa",
        image: "https://lh3.googleusercontent.com/d/1pWlGP-S6XaCT0w-66AD-yoHNqgP8ngwV",
      },
      {
        id: "ovalo-turquesa",
        name: "Óvalo Turquesa",
        image: "https://lh3.googleusercontent.com/d/1Q_DxF6cid-eNtQro5vQJL-NGgworOJzu",
      },
      {
        id: "cubo-fluorita",
        name: "Cubo Fluorita",
        image: "https://lh3.googleusercontent.com/d/1HisziGVdiTRyYMvRFoDuWzd4hcb_u9O7",
      },
      {
        id: "jade-limon",
        name: "Jade Limón",
        image: "https://lh3.googleusercontent.com/d/1fVy4gHipTz4noKqUldodcDSe2jJFjisA",
      },
      {
        id: "coral",
        name: "Coral",
        image: "https://lh3.googleusercontent.com/d/19QqLZFEc19BtJFRqV6quoTXXkjR1yjxA",
      },
      {
        id: "agatha-musgosa",
        name: "Ágata Musgosa",
        image: "https://lh3.googleusercontent.com/d/1FjtiDHO8_61RNIDBlOyMpMLKWKMs6tiM",
      },
      {
        id: "cubo-lapislazuli",
        name: "Cubo Lapislázuli",
        image: "https://lh3.googleusercontent.com/d/1PEx2y6EVjF6AoJtDx9BNesSOX9CBL7rE",
      },
      {
        id: "rodonita",
        name: "Rodonita",
        image: "https://lh3.googleusercontent.com/d/1l860S6fXYTNEGV9N0LDV3PWqAkiuKxSk",
      },
    ],
    sizes: [
      { size: "unico", label: "Talla Única", price: 450, priceFormatted: "$450" },
    ],
  },
  "anillo-cuarzo-agata": {
    hasStoneVariants: true,
    stones: [
      {
        id: "variante-1",
        name: "Variante 1",
        image: "https://lh3.googleusercontent.com/d/1uZb6i_pQ0riXUiMt9G5XimZ0jaKfKD_4",
      },
      {
        id: "variante-2",
        name: "Variante 2",
        image: "https://lh3.googleusercontent.com/d/1CzMBNcgRVj3AcuOKhmi3OxjgVSZSdnO9",
      },
    ],
    sizes: [
      { size: "unico", label: "Talla Única", price: 190, priceFormatted: "$190" },
    ],
  },
  "gargantilla-cubo-cuarzo-blanco": {
    hasStoneVariants: true,
    stones: [
      {
        id: "variante-1",
        name: "Variante 1",
        image: "https://lh3.googleusercontent.com/d/14SCx4u1x69hGVBnilBC_clcRHH4RHRAP",
      },
      {
        id: "variante-2",
        name: "Variante 2",
        image: "https://lh3.googleusercontent.com/d/1Pw38vS3CSSdppwPxY_Q0eFhFvQbgfOSJ",
      },
      {
        id: "variante-3",
        name: "Variante 3",
        image: "https://lh3.googleusercontent.com/d/1XhYORpjcZrLBZHq8H3lltEqLqc1gwK3u",
      },
    ],
    sizes: [
      { size: "unico", label: "Talla Única", price: 450, priceFormatted: "$450" },
    ],
  },
  // === ESCULTURAS CON VARIANTES ===
  "escultura-drusa-amatista-piedra": {
    hasStoneVariants: true,
    stones: [
      {
        id: "variante-a",
        name: "Variante A",
        image: "https://lh3.googleusercontent.com/d/1qn8qFlIdW7nRY_I1KOB-mHYb6VBhatO3",
      },
      {
        id: "variante-b",
        name: "Variante B",
        image: "https://lh3.googleusercontent.com/d/1TQgD2FaO4JUsP4-ouxCxisEYZC-w8kQH",
      },
      {
        id: "variante-c",
        name: "Variante C",
        image: "https://lh3.googleusercontent.com/d/13mkEuWiqMYS5HGCDWxemmDfOIgUD0HO3",
      },
      {
        id: "variante-d",
        name: "Variante D",
        image: "https://lh3.googleusercontent.com/d/1G7K17-wOgc2HVGaXoJ71xg3G-dJkXrxk",
      },
      {
        id: "variante-e",
        name: "Variante E",
        image: "https://lh3.googleusercontent.com/d/1GeDczc9xbg_TTxSiyrO_PrpEDAclmSkt",
      },
      {
        id: "variante-f",
        name: "Variante F",
        image: "https://lh3.googleusercontent.com/d/1ouPRkPMEncbgF2Y6Eqsu3EYBvWuKyO6c",
      },
    ],
    sizes: [
      { size: "estandar", label: "Estándar", price: 1300, priceFormatted: "$1,300" },
      { size: "media", label: "Media", price: 1500, priceFormatted: "$1,500" },
      { size: "grande", label: "Grande", price: 2300, priceFormatted: "$2,300" },
    ],
  },
  "escultura-drusa-amatista-hierro": {
    hasStoneVariants: true,
    stones: [
      {
        id: "vista-1",
        name: "Vista 1",
        image: "https://lh3.googleusercontent.com/d/1Hr3gs8Yvp3ZEJgdFlGZ1exmTbPdEPsuo",
      },
      {
        id: "vista-2",
        name: "Vista 2",
        image: "https://lh3.googleusercontent.com/d/1IH807RZS4PnusfiZPgtKWIAW06FlTwAj",
      },
      {
        id: "vista-3",
        name: "Vista 3",
        image: "https://lh3.googleusercontent.com/d/1NI82XwXnC_G0Q3qjQiJiAll9DKIk_i9z",
      },
    ],
    sizes: [
      { size: "unico", label: "Pieza Única", price: 6500, priceFormatted: "$6,500" },
    ],
  },
  "laja-agata-cafe-delgada": {
    hasStoneVariants: true,
    stones: [
      {
        id: "vista-1",
        name: "Vista 1",
        image: "https://lh3.googleusercontent.com/d/1MEIghUDZgo_fzoPMewKtqWMLTbMGwHGF",
      },
      {
        id: "vista-2",
        name: "Vista 2",
        image: "https://lh3.googleusercontent.com/d/1HZfdU316-KimBu8KTNb5awCV0F2AOlIz",
      },
      {
        id: "vista-3",
        name: "Vista 3",
        image: "https://lh3.googleusercontent.com/d/1QDFkRt4_KYj3RP8Y6lMLGfw5OanWbjE2",
      },
      {
        id: "vista-4",
        name: "Vista 4",
        image: "https://lh3.googleusercontent.com/d/1S2di72Qd-JfVMkXmKFYpczVQVCFiatEw",
      },
    ],
    sizes: [
      { size: "unico", label: "Pieza Única", price: 600, priceFormatted: "$600" },
    ],
  },
  "escultura-laja-fluorita": {
    hasStoneVariants: true,
    stones: [
      {
        id: "vista-1",
        name: "Vista 1",
        image: "https://lh3.googleusercontent.com/d/1EdG8Ma4h4Xn6mOhENNrZwwkcMC-z4S-e",
      },
      {
        id: "vista-2",
        name: "Vista 2",
        image: "https://lh3.googleusercontent.com/d/1ywdOCsx4uAIrC5BJhYCGgBPHpN_uZ-3_",
      },
      {
        id: "vista-3",
        name: "Vista 3",
        image: "https://lh3.googleusercontent.com/d/1f7AcZ_afHVgnaol_F0TbLIXbunSt34qe",
      },
    ],
    sizes: [
      { size: "unico", label: "Pieza Única", price: 950, priceFormatted: "$950" },
    ],
  },
  "punta-cuarzo-rosa-brasil": {
    hasStoneVariants: true,
    stones: [
      {
        id: "vista-1",
        name: "Vista 1",
        image: "https://lh3.googleusercontent.com/d/1hmrpgAdN3IJizqehuMwpd9VcTHDcORuC",
      },
      {
        id: "vista-2",
        name: "Vista 2",
        image: "https://lh3.googleusercontent.com/d/12ePVb5AYdlWQNi6_nNQNFFnNOAASyhyj",
      },
    ],
    sizes: [
      { size: "unico", label: "Pieza Única", price: 850, priceFormatted: "$850" },
    ],
  },
  "punta-cuarzo-lemuriano": {
    hasStoneVariants: true,
    stones: [
      {
        id: "vista-1",
        name: "Vista 1",
        image: "https://lh3.googleusercontent.com/d/13AT0DFgPfFQ9vHNUgLT11JWX_JoT8obO",
      },
      {
        id: "vista-2",
        name: "Vista 2",
        image: "https://lh3.googleusercontent.com/d/1U509vBtHAjY4dVWSEVlWs3a5Ynt6QlxC",
      },
      {
        id: "vista-3",
        name: "Vista 3",
        image: "https://lh3.googleusercontent.com/d/1efyVOIWqi9hVOHvCDlEDep6HjJhm9Nkf",
      },
    ],
    sizes: [
      { size: "chico", label: "Chico", price: 500, priceFormatted: "$500" },
      { size: "grande", label: "Grande", price: 1000, priceFormatted: "$1,000" },
    ],
  },
  "punta-aventurina-verde-brasil": {
    hasStoneVariants: true,
    stones: [
      {
        id: "vista-1",
        name: "Vista 1",
        image: "https://lh3.googleusercontent.com/d/1BKehBPpW494YovOG2IJNupqCNagS4XY_",
      },
      {
        id: "vista-2",
        name: "Vista 2",
        image: "https://lh3.googleusercontent.com/d/18u52gwbsgpyvDzoImvlaMvT_WBGRO_5h",
      },
    ],
    sizes: [
      { size: "unico", label: "Pieza Única", price: 850, priceFormatted: "$850" },
    ],
  },
  "cuarzo-rosa-bruto-chunk": {
    hasStoneVariants: true,
    stones: [
      {
        id: "vista-1",
        name: "Vista 1",
        image: "https://lh3.googleusercontent.com/d/1aD0NFEnEQslzy2ioN36wyx5G0VTRiLBb",
      },
      {
        id: "vista-2",
        name: "Vista 2",
        image: "https://lh3.googleusercontent.com/d/1oTQ7ULzCy5p9KWIYh9ezcj87TF5Ag2ge",
      },
      {
        id: "vista-3",
        name: "Vista 3",
        image: "https://lh3.googleusercontent.com/d/1A1x7FdyZcEGtxFoqefTZU48dtpVbiGpV",
      },
    ],
    sizes: [
      { size: "chico", label: "Chico", price: 350, priceFormatted: "$350" },
      { size: "mediano", label: "Mediano", price: 550, priceFormatted: "$550" },
      { size: "grande", label: "Grande", price: 759, priceFormatted: "$759" },
    ],
  },
  "escultura-turmalina-negra": {
    hasStoneVariants: true,
    stones: [
      {
        id: "vista-1",
        name: "Vista 1",
        image: "https://lh3.googleusercontent.com/d/1rXv1vtifgMvYwRW3O4qWdBihyaukztCR",
      },
    ],
    sizes: [
      { size: "unico", label: "Pieza Única", price: 2600, priceFormatted: "$2,600" },
    ],
  },
  "esfera-cuarzo": {
    hasStoneVariants: true,
    stones: [
      {
        id: "vista-1",
        name: "Vista 1",
        image: "https://lh3.googleusercontent.com/d/1pzYbk37-yhNt8q1i336k9voD2uaHhrf-",
      },
      {
        id: "vista-2",
        name: "Vista 2",
        image: "https://lh3.googleusercontent.com/d/19DnpPMtpqzgLRZdFZYNFmdNqMVwf7J_7",
      },
      {
        id: "vista-3",
        name: "Vista 3",
        image: "https://lh3.googleusercontent.com/d/1bP8vOVIYpP-S6pKOfwf3kbR-1z0Oudtu",
      },
    ],
    sizes: [
      { size: "estandar", label: "Estándar", price: 1500, priceFormatted: "$1,500" },
      { size: "premium", label: "Premium", price: 1700, priceFormatted: "$1,700" },
    ],
  },
  "escultura-pirita-madera": {
    hasStoneVariants: true,
    stones: [
      {
        id: "vista-1",
        name: "Vista 1",
        image: "https://lh3.googleusercontent.com/d/1qMHTN9qHzl5-ovIlgUUajl7-gM8JgTUF",
      },
      {
        id: "vista-2",
        name: "Vista 2",
        image: "https://lh3.googleusercontent.com/d/1Et2Bwe3KiHrPKxlIPKXA0pESyhiJqhcH",
      },
    ],
    sizes: [
      { size: "unico", label: "Pieza Única", price: 1500, priceFormatted: "$1,500" },
    ],
  },
  "escultura-fluorita-chunk": {
    hasStoneVariants: true,
    stones: [
      {
        id: "vista-1",
        name: "Vista 1",
        image: "https://lh3.googleusercontent.com/d/1OX9RIMFSXcMJFfWshFEaGotWnuvfTGis",
      },
      {
        id: "vista-2",
        name: "Vista 2",
        image: "https://lh3.googleusercontent.com/d/1PsRfy2YMceGSzjPZQTK8QFXd1xGYgaVa",
      },
      {
        id: "vista-3",
        name: "Vista 3",
        image: "https://lh3.googleusercontent.com/d/1_2WEZ4jwctCn7rTc17zve0mEFteU1gw-",
      },
    ],
    sizes: [
      { size: "unico", label: "Pieza Única", price: 350, priceFormatted: "$350" },
    ],
  },
};

/**
 * Check if a product has stone variants
 */
export function hasStoneVariants(productId: string): boolean {
  return productId in STONE_VARIANT_PRODUCTS;
}

/**
 * Get stone variants for a product
 */
export function getStoneVariants(productId: string): ProductStoneVariants | null {
  return STONE_VARIANT_PRODUCTS[productId] || null;
}
