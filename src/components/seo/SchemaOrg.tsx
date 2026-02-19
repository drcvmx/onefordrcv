import { Helmet } from "react-helmet-async";

const BASE_URL = "https://onesomosuno.com";

// Organization Schema
export function OrganizationSchema() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "ONE Somos Uno",
    url: BASE_URL,
    logo: `${BASE_URL}/logo.png`,
    description: "Centro de cristaloterapia, joyería sagrada y formación espiritual en México.",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Paseo de las Lilas 92, 2o piso (frente a City Market)",
      addressLocality: "Bosques de las Lomas",
      addressRegion: "CDMX",
      addressCountry: "MX",
      name: "Plaza Lilas Bosques",
    },
    sameAs: [
      "https://www.youtube.com/@onetodossomosuno",
      "https://www.instagram.com/onesomosuno",
      "https://www.facebook.com/onesomosuno",
    ],
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "customer service",
      availableLanguage: ["Spanish"],
    },
  };

  return (
    <Helmet>
      <script type="application/ld+json">{JSON.stringify(schema)}</script>
    </Helmet>
  );
}

// Product Schema
interface ProductSchemaProps {
  name: string;
  description: string;
  image: string;
  price: string;
  currency?: string;
  availability?: "InStock" | "OutOfStock" | "PreOrder";
  sku?: string;
  brand?: string;
}

export function ProductSchema({
  name,
  description,
  image,
  price,
  currency = "MXN",
  availability = "InStock",
  sku,
  brand = "ONE Somos Uno",
}: ProductSchemaProps) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Product",
    name,
    description,
    image,
    brand: {
      "@type": "Brand",
      name: brand,
    },
    ...(sku && { sku }),
    offers: {
      "@type": "Offer",
      price: price.replace(/[^0-9.]/g, ""),
      priceCurrency: currency,
      availability: `https://schema.org/${availability}`,
      seller: {
        "@type": "Organization",
        name: "ONE Somos Uno",
      },
    },
  };

  return (
    <Helmet>
      <script type="application/ld+json">{JSON.stringify(schema)}</script>
    </Helmet>
  );
}

// Course Schema
interface CourseSchemaProps {
  name: string;
  description: string;
  provider?: string;
  image?: string;
  price?: string;
  currency?: string;
  startDate?: string;
  endDate?: string;
  duration?: string;
}

export function CourseSchema({
  name,
  description,
  provider = "ONE Somos Uno",
  image,
  price,
  currency = "MXN",
  startDate,
  endDate,
  duration,
}: CourseSchemaProps) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Course",
    name,
    description,
    provider: {
      "@type": "Organization",
      name: provider,
      url: BASE_URL,
    },
    ...(image && { image }),
    ...(duration && { timeRequired: duration }),
    ...(price && {
      offers: {
        "@type": "Offer",
        price: price.replace(/[^0-9.]/g, ""),
        priceCurrency: currency,
        availability: "https://schema.org/InStock",
      },
    }),
    ...(startDate && { startDate }),
    ...(endDate && { endDate }),
  };

  return (
    <Helmet>
      <script type="application/ld+json">{JSON.stringify(schema)}</script>
    </Helmet>
  );
}

// Article/Blog Schema
interface ArticleSchemaProps {
  headline: string;
  description: string;
  image: string;
  datePublished: string;
  dateModified?: string;
  author?: string;
  url: string;
}

export function ArticleSchema({
  headline,
  description,
  image,
  datePublished,
  dateModified,
  author = "ONE Somos Uno",
  url,
}: ArticleSchemaProps) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline,
    description,
    image,
    datePublished,
    dateModified: dateModified || datePublished,
    author: {
      "@type": "Organization",
      name: author,
    },
    publisher: {
      "@type": "Organization",
      name: "ONE Somos Uno",
      logo: {
        "@type": "ImageObject",
        url: `${BASE_URL}/logo.png`,
      },
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `${BASE_URL}${url}`,
    },
  };

  return (
    <Helmet>
      <script type="application/ld+json">{JSON.stringify(schema)}</script>
    </Helmet>
  );
}

// Service Schema (for therapies)
interface ServiceSchemaProps {
  name: string;
  description: string;
  image?: string;
  price?: string;
  currency?: string;
  duration?: string;
}

export function ServiceSchema({
  name,
  description,
  image,
  price,
  currency = "MXN",
  duration,
}: ServiceSchemaProps) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    description,
    provider: {
      "@type": "Organization",
      name: "ONE Somos Uno",
      url: BASE_URL,
    },
    ...(image && { image }),
    ...(duration && { duration }),
    ...(price && {
      offers: {
        "@type": "Offer",
        price: price.replace(/[^0-9.]/g, ""),
        priceCurrency: currency,
      },
    }),
  };

  return (
    <Helmet>
      <script type="application/ld+json">{JSON.stringify(schema)}</script>
    </Helmet>
  );
}

// Breadcrumb Schema
interface BreadcrumbItem {
  name: string;
  url: string;
}

export function BreadcrumbSchema({ items }: { items: BreadcrumbItem[] }) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${BASE_URL}${item.url}`,
    })),
  };

  return (
    <Helmet>
      <script type="application/ld+json">{JSON.stringify(schema)}</script>
    </Helmet>
  );
}

// WebSite Schema with SearchAction
export function WebsiteSchema() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "ONE Somos Uno",
    url: BASE_URL,
    potentialAction: {
      "@type": "SearchAction",
      target: `${BASE_URL}/tienda?q={search_term_string}`,
      "query-input": "required name=search_term_string",
    },
  };

  return (
    <Helmet>
      <script type="application/ld+json">{JSON.stringify(schema)}</script>
    </Helmet>
  );
}
