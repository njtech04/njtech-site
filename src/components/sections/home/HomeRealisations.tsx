"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import Container from "@/components/ui/Container";
import SectionHeader from "@/components/ui/SectionHeader";

const items = [
  {
    image: "/images/chantiers/toit-paris-swap.webp",
    tag: "Toit-terrasse — Paris",
    title: "Swap d'antennes 4G / 5G",
    subtitle: "Antennes, RRU et câblage sur toiture parisienne",
    colSpan: "sm:col-span-2",
    rowSpan: "",
  },
  {
    image: "/images/chantiers/pylone-nacelle.webp",
    tag: "Pylône",
    title: "Ajout de secteurs sur pylône",
    subtitle: "Pose d'antennes et RRU en nacelle",
    colSpan: "",
    rowSpan: "sm:row-span-2",
  },
  {
    image: "/images/chantiers/chateau-eau.webp",
    tag: "Château d'eau",
    title: "Site radio sur château d'eau",
    subtitle: "Travaux en hauteur, chemins de câbles",
    colSpan: "",
    rowSpan: "",
  },
  {
    image: "/images/chantiers/armoire-nuit.webp",
    tag: "Intervention de nuit",
    title: "Armoire outdoor",
    subtitle: "Raccordements et mise en service",
    colSpan: "",
    rowSpan: "",
  },
  {
    image: "/images/chantiers/supports-antennes-1.webp",
    tag: "Site neuf",
    title: "Supports d'antennes en terrasse",
    subtitle: "Mâts lestés et échelles d'accès",
    colSpan: "",
    rowSpan: "",
  },
  {
    image: "/images/chantiers/plateforme-terrasse.webp",
    tag: "Terrasse technique",
    title: "Plateforme et masquage",
    subtitle: "Supports, RRU et chemins de câbles",
    colSpan: "sm:col-span-2",
    rowSpan: "",
  },
];

export default function Realisations() {
  return (
    <section id="realisations" className="relative overflow-hidden bg-white py-32">
      {/* Fade depuis la section Services sombre */}
      <div className="from-navy-950/20 pointer-events-none absolute inset-x-0 top-0 z-10 h-20 bg-gradient-to-b to-transparent" />
      {/* Fade vers la section Clients sombre */}
      <div className="to-navy-950/18 pointer-events-none absolute inset-x-0 bottom-0 z-10 h-28 bg-gradient-to-b from-transparent" />
      <Container>
        <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-end">
          <SectionHeader
            label="Réalisations"
            title={
              <>
                Nos chantiers, <span className="text-gradient-signal">sur le terrain</span>.
              </>
            }
            description="Photos de nos chantiers : toits-terrasses parisiens, pylônes, châteaux d'eau et sites neufs en Île-de-France et en Normandie."
          />
          <Link
            href="/realisations"
            className="tap-target group text-body text-navy-500 hover:text-navy-900 inline-flex shrink-0 items-center gap-2 font-semibold transition-colors"
          >
            Voir toutes les réalisations
            <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>

        {/* Grille bento — effet projecteur en CSS via group/peer */}
        <div className="bento-grid mt-14 grid auto-rows-[260px] gap-3 sm:grid-cols-3">
          {items.map((it, i) => (
            <motion.figure
              key={it.title}
              initial={{ opacity: 0, y: 44 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.85, delay: i * 0.06, ease: [0.16, 1, 0.3, 1] }}
              className={[
                "bento-card group bg-navy-950 relative cursor-pointer overflow-hidden rounded-2xl",
                it.colSpan,
                it.rowSpan,
              ]
                .filter(Boolean)
                .join(" ")}
            >
              {/* Image */}
              <Image
                src={it.image}
                alt={it.title}
                fill
                sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                className="object-cover opacity-75 transition-all duration-500 group-hover:scale-[1.06] group-hover:opacity-95"
              />

              {/* Voile dégradé */}
              <div className="from-navy-950 via-navy-950/20 absolute inset-0 bg-gradient-to-t to-transparent" />

              {/* Tag */}
              <div className="absolute inset-x-0 top-0 flex items-center justify-between p-4">
                <span className="inline-flex items-center rounded-full bg-white/[0.11] px-3 py-1 text-[10px] font-bold tracking-[0.18em] text-white uppercase backdrop-blur-sm">
                  {it.tag}
                </span>
              </div>

              {/* Légende — les caractéristiques remontent au survol */}
              <figcaption className="absolute inset-x-0 bottom-0 p-5">
                <div className="text-lead leading-tight font-semibold text-white">{it.title}</div>

                <div className="mt-3 translate-y-3 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                  <div className="text-body text-white/55">{it.subtitle}</div>
                </div>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </Container>

      {/*
        Projecteur : au survol d'une carte bento, les autres sont assombries.
        Pur CSS via :has() — no JS needed, graceful fallback.
      */}
      <style>{`
        @media (hover: hover) {
          .bento-grid:has(.bento-card:hover) .bento-card:not(:hover) {
            opacity: 0.55;
            transform: scale(0.985);
            transition: opacity 0.4s ease, transform 0.4s ease;
          }
          .bento-grid .bento-card {
            transition: opacity 0.4s ease, transform 0.4s ease;
          }
        }
      `}</style>
    </section>
  );
}
