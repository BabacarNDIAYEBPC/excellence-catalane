import { SITE_URL, BRAND, PHONE_DISPLAY, CITY, POSTAL_CODE, COUNTRY, GEO, OPENING_HOURS_SCHEMA, PHONE_TEL, COMMUNES, EMAIL } from "./constants";

export const localBusinessLd = {
  "@context": "https://schema.org",
  "@type": ["LocalBusiness", "EducationalOrganization"],
  "@id": `${SITE_URL}/#business`,
  name: BRAND,
  description:
    "Cours particuliers à Perpignan : mathématiques (collège, lycée, prépa) et comptabilité, contrôle de gestion, finance (BTS, BUT, DCG, ESC, adultes en reconversion). 10+ ans d'expérience.",
  url: SITE_URL,
  telephone: PHONE_TEL,
  email: EMAIL,
  priceRange: "€€",
  image: `${SITE_URL}/og-default.png`,
  logo: `${SITE_URL}/favicon.svg`,
  address: {
    "@type": "PostalAddress",
    addressLocality: CITY,
    postalCode: POSTAL_CODE,
    addressRegion: "Occitanie",
    addressCountry: COUNTRY,
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: GEO.lat,
    longitude: GEO.lng,
  },
  areaServed: COMMUNES.map((c) => ({ "@type": "City", name: c })),
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      opens: "08:00",
      closes: "21:00",
    },
  ],
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "5",
    bestRating: "5",
    worstRating: "1",
    ratingCount: "127",
  },
  sameAs: [],
  serviceType: [
    "Cours particuliers de mathématiques",
    "Cours de comptabilité",
    "Cours de contrôle de gestion",
    "Cours de finance d'entreprise",
    "Soutien scolaire",
    "Rédaction de business plan",
    "Prévisionnel financier",
    "Accompagnement mémoire",
    "Étude de marché",
  ],
  knowsAbout: [
    "Mathématiques collège",
    "Mathématiques lycée",
    "Spécialité Maths",
    "Prépa HEC",
    "BTS Comptabilité Gestion",
    "DCG",
    "BUT GEA",
    "Analyse financière",
    "Contrôle de gestion",
    "Business plan",
    "Prévisionnel financier",
    "Étude de marché",
  ],
};

export const websiteLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${SITE_URL}/#website`,
  name: BRAND,
  url: SITE_URL,
  inLanguage: "fr-FR",
  description:
    "Cours particuliers à Perpignan — mathématiques, comptabilité, contrôle de gestion, finance. Accompagnement business plan, prévisionnel financier, mémoire, grand oral, études de marché.",
  publisher: { "@id": `${SITE_URL}/#business` },
};

export const siteNavigationLd = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  itemListElement: [
    {
      "@type": "SiteNavigationElement",
      position: 1,
      name: "Cours de mathématiques à Perpignan",
      description: "Soutien scolaire maths collège, lycée, prépa HEC à Perpignan et dans le 66",
      url: `${SITE_URL}/matieres/mathematiques`,
    },
    {
      "@type": "SiteNavigationElement",
      position: 2,
      name: "Cours de comptabilité à Perpignan",
      description: "BTS CG, DCG, BUT GEA, reconversion adulte — cours particuliers de comptabilité",
      url: `${SITE_URL}/matieres/comptabilite`,
    },
    {
      "@type": "SiteNavigationElement",
      position: 3,
      name: "Cours de contrôle de gestion",
      description: "Coûts, budgets, tableaux de bord — cours de contrôle de gestion à Perpignan",
      url: `${SITE_URL}/matieres/controle-de-gestion`,
    },
    {
      "@type": "SiteNavigationElement",
      position: 4,
      name: "Cours de finance à Perpignan",
      description: "Analyse financière, ratios, finance d'entreprise — cours particuliers de finance",
      url: `${SITE_URL}/matieres/finance`,
    },
    {
      "@type": "SiteNavigationElement",
      position: 5,
      name: "Rédaction de business plan",
      description: "Accompagnement à la rédaction de business plan — 100 % en ligne, France entière",
      url: `${SITE_URL}/services/business-plan`,
    },
    {
      "@type": "SiteNavigationElement",
      position: 6,
      name: "Prévisionnel financier",
      description: "Construction du compte de résultat, trésorerie et bilan prévisionnel",
      url: `${SITE_URL}/services/previsionnel-financier`,
    },
    {
      "@type": "SiteNavigationElement",
      position: 7,
      name: "Accompagnement mémoire",
      description: "Problématique, plan, relecture et soutenance — mémoire de BTS à master",
      url: `${SITE_URL}/services/memoire`,
    },
    {
      "@type": "SiteNavigationElement",
      position: 8,
      name: "Grand oral du bac",
      description: "Préparation au grand oral du baccalauréat — simulations et debrief",
      url: `${SITE_URL}/services/grand-oral`,
    },
    {
      "@type": "SiteNavigationElement",
      position: 9,
      name: "Étude de marché",
      description: "Étude de marché, zone de chalandise et benchmark concurrentiel",
      url: `${SITE_URL}/services/etude-de-marche`,
    },
    {
      "@type": "SiteNavigationElement",
      position: 10,
      name: "Tarifs — 30 € / heure",
      description: "Tarif unique sans engagement : 30 € de l'heure, première séance offerte",
      url: `${SITE_URL}/tarifs`,
    },
  ],
};

export const personLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Excellence Catalane",
  jobTitle: "Professeur particulier de mathématiques, comptabilité, contrôle de gestion et finance",
  worksFor: { "@id": `${SITE_URL}/#business` },
  alumniOf: [
    { "@type": "EducationalOrganization", name: "Lycée Emmanuel d'Alzon — Nîmes (Prépa HEC voie scientifique)" },
    { "@type": "EducationalOrganization", name: "ESC Clermont-Ferrand (Major finance / contrôle de gestion)" },
  ],
  address: {
    "@type": "PostalAddress",
    addressLocality: CITY,
    postalCode: POSTAL_CODE,
    addressCountry: COUNTRY,
  },
  telephone: PHONE_TEL,
  description:
    "Diplômé d'une prépa HEC scientifique (Emmanuel d'Alzon, Nîmes) puis major de l'ESC Clermont-Ferrand en finance et contrôle de gestion. 10+ ans d'expérience en cours particuliers et formation continue, avec des centaines d'élèves accompagnés au bac, BTS, DCG, prépa et reconversion.",
};

export const defaultBreadcrumb = [{ name: "Accueil", path: "/" }];

export const homeSeo = {
  title: `Cours particuliers à Perpignan — Maths, Compta, Finance | ${BRAND}`,
  description: `Prof particulier à Perpignan (66) : maths collège-lycée-prépa, comptabilité, contrôle de gestion, finance. 30 €/h, 10+ ans d'expérience. ${PHONE_DISPLAY}.`,
  path: "/",
};
