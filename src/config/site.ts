/**
 * Source de vérité unique du site NJTECH Solution.
 *
 * Toute donnée d'entreprise (coordonnées, navigation, SEO) est définie ICI
 * et importée ailleurs — ne jamais recopier ces valeurs dans un composant.
 * Modifier une coordonnée = modifier ce fichier uniquement.
 */

export const siteConfig = {
  name: "NJTECH Solution",
  url: "https://njtech.fr",
  description:
    "NJTECH Solution déploie, maintient et sécurise les infrastructures télécom 4G/5G en France. Aménagement de sites radio, antennes, faisceaux hertziens, bureau d'étude et équipes terrain.",
} as const;

/** Coordonnées de l'entreprise. */
export const contact = {
  email: "contact@njtech.fr",

  address: {
    street: "1 avenue de la 1re Armée Française",
    postalCode: "95600",
    city: "Eaubonne",
    country: "FR",
    /** Coordonnées GPS du siège (JSON-LD). */
    geo: { latitude: 48.9922, longitude: 2.2779 },
  },

  hours: {
    days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
    opens: "08:00",
    closes: "18:00",
  },
} as const;

/** Adresse postale sur une ligne — `1 avenue de la 1re Armée Française, 95600 Eaubonne`. */
export const formattedAddress = `${contact.address.street}, ${contact.address.postalCode} ${contact.address.city}`;

/** Lien `mailto:` prêt à l'emploi. */
export const mailtoHref = `mailto:${contact.email}`;

/** URL Google Maps du siège (lien externe + iframe d'intégration). */
export const mapsQuery = encodeURIComponent(`${formattedAddress} France`);
export const mapsLinkHref = `https://maps.google.com/?q=${mapsQuery}`;
export const mapsEmbedSrc = `https://maps.google.com/maps?q=${mapsQuery}&output=embed&z=17&hl=fr`;

/**
 * Liens externes de l'entreprise.
 *
 * TODO: cette valeur est encore un repère à remplacer avant la mise en
 * production. Les modifier ici les met à jour partout : pied de page, page
 * contact et données structurées lues par Google.
 */
export const social = {
  /** URL de la page entreprise LinkedIn. */
  linkedin: "https://www.linkedin.com/company/njtech-solution",
} as const;

/** Navigation principale (Navbar). */
export const mainNav = [
  { href: "/a-propos", label: "À propos" },
  { href: "/services", label: "Prestations" },
  { href: "/realisations", label: "Réalisations" },
  { href: "/contact", label: "Contact" },
] as const;

/** Liens du pied de page, groupés par colonne. */
export const footerNav = {
  company: [
    { label: "À propos", href: "/a-propos" },
    { label: "Méthodologie", href: "/a-propos#methodology" },
    { label: "Nos réalisations", href: "/realisations" },
    { label: "Zone d'intervention", href: "/a-propos#coverage" },
  ],
  services: [
    { label: "Sites radio 4G / 5G", href: "/services/amenagement-sites-radio" },
    { label: "Antennes & faisceaux", href: "/services/deploiement-antennes" },
    { label: "Bureau d'étude", href: "/services/bureau-etude" },
    { label: "Maintenance & SAV", href: "/services/maintenance-sav" },
  ],
  legal: [
    { label: "Mentions légales", href: "/mentions-legales" },
    { label: "Politique de confidentialité", href: "/politique-de-confidentialite" },
    { label: "Politique cookies", href: "/politique-cookies" },
    { label: "CGU", href: "/cgu" },
  ],
} as const;
