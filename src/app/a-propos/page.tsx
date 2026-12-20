import type { Metadata } from "next";
import PageHero from "@/components/layout/PageHero";
import About from "@/components/sections/about/About";
import Methodology from "@/components/sections/about/Methodology";
import Safety from "@/components/sections/about/Safety";
import Clients from "@/components/sections/shared/Clients";
import Coverage from "@/components/sections/about/Coverage";
import HomeCta from "@/components/sections/home/HomeCta";

export const metadata: Metadata = {
  title: "À propos",
  description:
    "Découvrez NJTECH Solution : plus de 5 ans d'expérience terrain, des équipes de monteurs, un étancheur et un bureau d'étude intégré. Sous-traitance clé en main pour intégrateurs.",
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        label="À propos"
        title="Un acteur de terrain au service de la connectivité."
        description="Avec plus de 5 ans d'expérience terrain, NJTECH accompagne opérateurs et intégrateurs dans le déploiement, l'intégration et la maintenance des infrastructures télécom françaises."
      />
      <About />
      <Methodology />
      <Safety />
      <Clients />
      <Coverage />
      <HomeCta />
    </>
  );
}
