"use client";

import { motion } from "framer-motion";
import { ShieldCheck, Radio, MapPin, Users, Zap, HardHat, BookOpen, Clock } from "lucide-react";
import Container from "@/components/ui/Container";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";

const hero = {
  icon: ShieldCheck,
  value: "100%",
  label: "Sécurité gérée en interne",
  desc: "PPSPS, VIC et plans de prévention rédigés en interne. Habilitations à jour, EPI et antichutes certifiés, consignation et coupure des émissions avant chaque intervention.",
  kpis: [
    "PPSPS & VIC",
    "Plans de prévention",
    "Habilitations à jour",
    "EPI & antichutes certifiés",
  ],
};

const featured = [
  {
    icon: Zap,
    value: "Nuit & WE",
    unit: "",
    label: "Interventions possibles",
    desc: "Des équipes de monteurs et un étancheur intégré, suivis par un conducteur de travaux dédié.",
  },
  {
    icon: Users,
    value: "DOE",
    unit: "",
    label: "Clé en main",
    desc: "Sous-traitance complète pour intégrateurs : de la préparation du chantier jusqu'au DOE, sans rupture.",
  },
  {
    icon: MapPin,
    value: "IDF",
    unit: "",
    label: "Île-de-France · Normandie",
    desc: "Nos zones principales, avec des équipes mobiles capables d'intervenir partout en France.",
  },
];

const secondary = [
  {
    icon: Clock,
    value: "5",
    unit: "+",
    label: "Ans d'expérience terrain",
    desc: "Toits-terrasses, pylônes, châteaux d'eau : sites neufs comme existants.",
  },
  {
    icon: Radio,
    value: "4G·5G·FH",
    unit: "",
    label: "Technologies déployées",
    desc: "Antennes sectorielles, faisceaux hertziens PDH/SDH, équipements RAN.",
  },
  {
    icon: BookOpen,
    value: "1",
    unit: "",
    label: "Bureau d'étude intégré",
    desc: "Plans DP, DTB, DIM, APS, APD et DOE, photomontages et suivi de conformité.",
  },
  {
    icon: HardHat,
    value: "100",
    unit: "%",
    label: "Travail documenté",
    desc: "Check SRI, recette et DOE complet remis à chaque fin de chantier.",
  },
];

export default function WhyNJTECH() {
  return (
    <section className="noise bg-navy-950 relative overflow-hidden py-36 text-white">
      {/* Ligne d'accent en haut */}
      <div className="via-signal-500/25 absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent to-transparent" />
      <div className="bg-signal-600/[0.06] pointer-events-none absolute top-1/2 -left-40 size-[40rem] -translate-y-1/2 rounded-full blur-[120px]" />
      <div className="bg-signal-600/[0.05] pointer-events-none absolute -right-40 bottom-0 size-[32rem] rounded-full blur-[120px]" />

      <Container className="relative">
        <div className="mb-14 flex flex-col items-start justify-between gap-8 md:flex-row md:items-end">
          <div className="max-w-xl">
            <motion.div
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="section-label text-signal-400 mb-7"
            >
              Pourquoi NJTECH
            </motion.div>
            <motion.h2
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: 0.07 }}
              className="text-h2 md:text-h1 leading-[1.08] font-semibold tracking-[-0.033em] text-white"
            >
              Ce qui nous distingue
              <br />
              <span className="text-gradient-signal">sur le terrain.</span>
            </motion.h2>
          </div>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.15 }}
            className="md:text-body-lg max-w-sm text-base leading-[1.75] text-white/55"
          >
            NJTECH combine expertise technique, rigueur opérationnelle et réactivité pour devenir le
            partenaire de référence des opérateurs français.
          </motion.p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 36 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="group border-signal-500/25 bg-signal-500/[0.06] relative overflow-hidden rounded-2xl border p-8 md:p-10"
        >
          {/* Emerald glow */}
          <div className="bg-signal-500/[0.12] group-hover:bg-signal-500/[0.18] pointer-events-none absolute -top-20 -left-20 size-72 rounded-full blur-[80px] transition-all duration-500" />
          <div className="via-signal-500/30 pointer-events-none absolute top-0 right-0 h-px w-1/2 bg-gradient-to-l from-transparent to-transparent" />

          <div className="relative grid gap-10 md:grid-cols-[auto_1fr] md:items-center md:gap-16">
            {/* Gauche — chiffre clé */}
            <div className="flex items-center gap-6 md:flex-col md:items-start md:gap-4">
              <hero.icon className="text-signal-400 size-14" strokeWidth={1.5} />
              <div>
                <div className="text-signal-400 text-[5rem] leading-none font-black tracking-[-0.05em] md:text-[7rem]">
                  <AnimatedCounter value={hero.value} duration={1200} />
                </div>
                <div className="text-lead text-signal-300/80 mt-1 font-bold">{hero.label}</div>
              </div>
            </div>

            {/* Droite — description + indicateurs */}
            <div>
              <p className="md:text-lead max-w-2xl text-base leading-[1.82] text-white/55">
                {hero.desc}
              </p>
              <div className="mt-6 flex flex-wrap gap-2">
                {hero.kpis.map((k) => (
                  <span
                    key={k}
                    className="border-signal-500/20 bg-signal-500/[0.08] text-caption text-signal-300/80 rounded-full border px-3.5 py-1.5 font-semibold"
                  >
                    {k}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </motion.div>

        <div className="mt-3 grid gap-3 sm:grid-cols-3">
          {featured.map((f, i) => (
            <motion.div
              key={f.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.8, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="group hover:border-signal-500/30 relative overflow-hidden rounded-2xl border border-white/[0.11] bg-white/[0.04] p-7 transition-all duration-500 hover:bg-white/[0.07]"
            >
              <div className="bg-signal-500/0 group-hover:bg-signal-500/[0.1] pointer-events-none absolute -top-10 -right-10 size-40 rounded-full blur-3xl transition-all duration-500" />
              <div className="relative">
                <f.icon className="text-signal-400 mb-5 size-10" strokeWidth={1.5} />
                <div className="text-h1 leading-none font-black tracking-[-0.04em] text-white">
                  <AnimatedCounter value={f.value} duration={1600} />
                  {f.unit && <span className="text-[2rem]">{f.unit}</span>}
                </div>
                <div className="text-body mt-3 font-semibold text-white/85">{f.label}</div>
                <p className="md:text-body mt-2 text-base leading-[1.65] text-white/55">{f.desc}</p>
                <div className="from-signal-500 to-signal-400/60 mt-5 h-px w-0 rounded-full bg-gradient-to-r transition-all duration-500 group-hover:w-10" />
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {secondary.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.7, delay: i * 0.07, ease: [0.16, 1, 0.3, 1] }}
              className="group relative overflow-hidden rounded-2xl border border-white/[0.07] bg-white/[0.04] p-6 transition-all duration-500 hover:border-white/[0.11] hover:bg-white/[0.04]"
            >
              <div className="bg-signal-500/0 group-hover:bg-signal-500/[0.07] pointer-events-none absolute -top-10 -right-10 size-28 rounded-full blur-2xl transition-all duration-500" />
              <div className="relative">
                <s.icon className="text-signal-400 mb-4 size-10" strokeWidth={1.5} />
                <div className="text-h2 leading-none font-black tracking-[-0.04em] text-white">
                  <AnimatedCounter value={s.value} duration={1600} />
                  {s.unit && <span className="text-h3">{s.unit}</span>}
                </div>
                <div className="text-body mt-2.5 font-semibold text-white/70">{s.label}</div>
                <p className="text-caption mt-1.5 leading-[1.6] text-white/55">{s.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}
