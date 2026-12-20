"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import Container from "@/components/ui/Container";

const sections = [
  {
    id: "amenagement-sites-radio",
    title: "Aménagement de sites radio",
    description:
      "Sites neufs ou existants — toits-terrasses, pylônes, châteaux d'eau. De la préparation du chantier jusqu'au DOE.",
    items: [
      {
        image: "/images/chantiers/supports-antennes-2.webp",
        tag: "Site neuf",
        title: "Supports d'antennes en terrasse",
        subtitle: "Mâts lestés, haubanage et échelles d'accès",
        span: "",
      },
      {
        image: "/images/chantiers/terrasse-shelter.webp",
        tag: "Toit-terrasse",
        title: "Site finalisé",
        subtitle: "Masquage, RRU et chemins de câbles",
        span: "",
      },
      {
        image: "/images/chantiers/chateau-eau.webp",
        tag: "Château d'eau",
        title: "Site radio sur château d'eau",
        subtitle: "Travaux en hauteur",
        span: "",
      },
      {
        image: "/images/chantiers/supports-antennes-3.webp",
        tag: "Site neuf",
        title: "Préparation des supports",
        subtitle: "Avant pose des antennes",
        span: "",
      },
      {
        image: "/images/chantiers/plateforme-terrasse.webp",
        tag: "Terrasse technique",
        title: "Plateforme et masquage",
        subtitle: "Supports, RRU et garde-corps",
        span: "lg:col-span-2",
      },
    ],
  },
  {
    id: "deploiement-antennes",
    title: "Déploiement antennes & faisceaux",
    description:
      "Swaps d'antennes, ajouts de secteurs, pose de RRU et câblage, sur toitures comme sur pylônes.",
    items: [
      {
        image: "/images/chantiers/toit-paris-swap.webp",
        tag: "Paris",
        title: "Swap d'antennes 4G / 5G",
        subtitle: "Toiture parisienne",
        span: "",
      },
      {
        image: "/images/chantiers/pylone-nacelle.webp",
        tag: "Pylône",
        title: "Ajout de secteurs",
        subtitle: "Intervention en nacelle",
        span: "",
      },
      {
        image: "/images/chantiers/toit-zinc-paris.webp",
        tag: "Toiture zinc",
        title: "Antenne sectorielle",
        subtitle: "Accès sécurisé par ligne de vie",
        span: "",
      },
      {
        image: "/images/chantiers/toit-multi-operateurs.webp",
        tag: "Multi-opérateurs",
        title: "Site partagé en toiture",
        subtitle: "Cohabitation de plusieurs opérateurs",
        span: "lg:col-span-2",
      },
      {
        image: "/images/technician-climbing.webp",
        tag: "Antennes",
        title: "Intervention en hauteur",
        subtitle: "Travaux sur pylône — EPI complets",
        span: "",
      },
    ],
  },
  {
    id: "bureau-etude",
    title: "Bureau d'étude",
    description:
      "Plans DP / DTB / DIM / APS / APD / DOE, photomontages et suivi de conformité, préparés en interne.",
    items: [
      {
        image: "/images/bts-cabinet.webp",
        tag: "BTS",
        title: "Armoire technique & raccordements",
        subtitle: "Chemin de câbles, intégration baie",
        span: "lg:col-span-2",
      },
    ],
  },
  {
    id: "maintenance-sav",
    title: "Maintenance & SAV",
    description:
      "Interventions correctives, vérification avant remise en service — y compris de nuit et le week-end.",
    items: [
      {
        image: "/images/chantiers/armoire-nuit.webp",
        tag: "Nuit",
        title: "Intervention de nuit",
        subtitle: "Armoire outdoor, remise en service",
        span: "",
      },
      {
        image: "/images/team-njtech.webp",
        tag: "Équipe terrain",
        title: "Préparation matériel",
        subtitle: "Contrôle avant déploiement",
        span: "",
      },
    ],
  },
];

export default function RealisationsGrid() {
  return (
    <section className="bg-white py-20">
      {sections.map((sec, si) => (
        <div
          key={sec.id}
          id={sec.id}
          /* scroll-mt compense la navbar fixe (~80px) */
          className="scroll-mt-28"
        >
          <Container className="py-16">
            {/* En-tête de section */}
            <motion.div
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="border-navy-100/70 mb-10 flex flex-col gap-4 border-b pb-8 md:flex-row md:items-end md:justify-between"
            >
              <div>
                <div className="mb-3 flex items-center gap-2.5">
                  <span className="text-eyebrow text-navy-400/60 font-bold tracking-[0.28em] uppercase">
                    0{si + 1}
                  </span>
                  <span className="bg-signal-500/50 h-px w-6" />
                </div>
                <h2 className="text-h3 text-navy-950 font-bold tracking-tight">{sec.title}</h2>
              </div>
              <p className="text-body-lg text-navy-500/70 max-w-md leading-[1.72] md:text-right">
                {sec.description}
              </p>
            </motion.div>

            {/* Cartes */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
              className="grid auto-rows-[300px] gap-3 sm:grid-cols-2 lg:grid-cols-3"
            >
              {sec.items.map((it, i) => (
                <figure
                  key={it.title + i}
                  className={`group bg-navy-950 relative overflow-hidden ${it.span}`}
                >
                  <Image
                    src={it.image}
                    alt={it.title}
                    fill
                    sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    className="object-cover opacity-70 transition-all duration-500 group-hover:scale-[1.05] group-hover:opacity-85"
                  />
                  <div className="from-navy-950 via-navy-950/10 absolute inset-0 bg-gradient-to-t to-transparent" />

                  <div className="absolute inset-x-0 top-0 p-4">
                    <span className="inline-flex items-center bg-white/[0.11] px-3 py-1 text-[10px] font-bold tracking-[0.2em] text-white uppercase backdrop-blur-sm">
                      {it.tag}
                    </span>
                  </div>

                  <figcaption className="absolute inset-x-0 bottom-0 p-5 text-white">
                    <div className="text-lead leading-tight font-semibold">{it.title}</div>
                    <div className="mt-2.5 translate-y-2 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                      <div className="text-body text-white/55">{it.subtitle}</div>
                    </div>
                  </figcaption>
                </figure>
              ))}
            </motion.div>
          </Container>

          {/* Séparateur entre sections */}
          {si < sections.length - 1 && (
            <div className="mx-auto max-w-7xl px-6">
              <div className="bg-navy-100/60 h-px" />
            </div>
          )}
        </div>
      ))}
    </section>
  );
}
