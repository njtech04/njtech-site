"use client";

import { useEffect, useState } from "react";
import { Calendar, ChevronRight } from "lucide-react";
import Container from "@/components/ui/Container";

export interface LegalSection {
  id: string;
  title: string;
}

interface Props {
  title: string;
  lastUpdated: string;
  sections: LegalSection[];
  children: React.ReactNode;
}

export default function LegalLayout({ title, lastUpdated, sections, children }: Props) {
  const [active, setActive] = useState(sections[0]?.id ?? "");

  /* Highlight active TOC entry as user scrolls */
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) setActive(e.target.id);
        }
      },
      { rootMargin: "-15% 0px -70% 0px" },
    );
    sections.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [sections]);

  return (
    <>
      <section className="bg-navy-950 relative overflow-hidden pt-40 pb-14 text-white">
        <div className="bg-signal-600/[0.07] pointer-events-none absolute -top-40 left-1/2 h-[28rem] w-[56rem] -translate-x-1/2 rounded-full blur-[120px]" />
        <Container className="relative">
          <div className="section-label text-signal-400 mb-6">Informations légales</div>
          <h1 className="text-h2 md:text-h1 font-semibold tracking-[-0.033em] text-white">
            {title}
          </h1>
          <div className="text-body mt-4 flex items-center gap-2 text-white/55">
            <Calendar className="size-3.5" />
            Dernière mise à jour :{" "}
            <strong className="font-semibold text-white/55">{lastUpdated}</strong>
          </div>
          <div className="from-signal-500/40 via-signal-500/10 mt-10 h-px bg-gradient-to-r to-transparent" />
        </Container>
      </section>

      <section className="bg-white py-16">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[200px_1fr] xl:grid-cols-[220px_1fr]">
            {/* Sommaire latéral collant */}
            <aside className="hidden lg:block">
              <div className="sticky top-28">
                <p className="text-eyebrow text-navy-400/70 mb-4 font-bold tracking-[0.24em] uppercase">
                  Sommaire
                </p>
                <nav className="space-y-0.5">
                  {sections.map((s) => (
                    <a
                      key={s.id}
                      href={`#${s.id}`}
                      className={[
                        "text-body flex items-center gap-2 rounded-lg px-3 py-2 leading-snug font-medium transition-all duration-200",
                        active === s.id
                          ? "bg-signal-50 text-signal-600"
                          : "text-navy-400 hover:bg-navy-50 hover:text-navy-800",
                      ].join(" ")}
                    >
                      {active === s.id && (
                        <ChevronRight className="text-signal-500 size-3 shrink-0" />
                      )}
                      {s.title}
                    </a>
                  ))}
                </nav>
              </div>
            </aside>

            {/* Prose */}
            <div className="legal-prose max-w-3xl min-w-0">{children}</div>
          </div>
        </Container>
      </section>

      <style>{`
        .legal-prose h2 {
          font-family: var(--font-space-grotesk), system-ui, sans-serif;
          font-size: 1.25rem;
          font-weight: 600;
          color: #0d1626;
          letter-spacing: -0.02em;
          margin-top: 2.75rem;
          margin-bottom: 0.9rem;
          padding-top: 2rem;
          border-top: 1px solid #e5eaf5;
          scroll-margin-top: 6rem;
        }
        .legal-prose h2:first-of-type {
          margin-top: 0;
          padding-top: 0;
          border-top: none;
        }
        .legal-prose h3 {
          font-family: var(--font-space-grotesk), system-ui, sans-serif;
          font-size: 0.98rem;
          font-weight: 600;
          color: #2c4b72;
          margin-top: 1.6rem;
          margin-bottom: 0.5rem;
          scroll-margin-top: 6rem;
        }
        .legal-prose p {
          font-size: 0.9rem;
          line-height: 1.85;
          color: #2c4b72;
          margin-bottom: 0.9rem;
        }
        .legal-prose ul, .legal-prose ol {
          margin: 0.6rem 0 1rem 1.4rem;
        }
        .legal-prose ul { list-style: disc; }
        .legal-prose ol { list-style: decimal; }
        .legal-prose li {
          font-size: 0.9rem;
          line-height: 1.78;
          color: #2c4b72;
          margin-bottom: 0.3rem;
        }
        .legal-prose a {
          color: #e8862f;
          text-decoration: underline;
          text-underline-offset: 3px;
        }
        .legal-prose a:hover { color: #cf6a24; }
        .legal-prose strong {
          font-weight: 600;
          color: #0d1626;
        }
        .legal-prose .note {
          background: #fff6ec;
          border-left: 3px solid #e8862f;
          border-radius: 0 8px 8px 0;
          padding: 0.9rem 1.1rem;
          margin: 1.2rem 0;
          font-size: 0.86rem;
          color: #0369a1;
          line-height: 1.72;
        }
        .legal-prose .warn {
          background: #fffbeb;
          border-left: 3px solid #f59e0b;
          border-radius: 0 8px 8px 0;
          padding: 0.9rem 1.1rem;
          margin: 1.2rem 0;
          font-size: 0.86rem;
          color: #78350f;
          line-height: 1.72;
        }
        .legal-prose table {
          width: 100%;
          border-collapse: collapse;
          font-size: 0.87rem;
          margin: 1.2rem 0;
        }
        .legal-prose th {
          background: #f4f7fb;
          font-weight: 600;
          color: #0d1626;
          text-align: left;
          padding: 0.6rem 0.9rem;
          border: 1px solid #dbe6f3;
        }
        .legal-prose td {
          padding: 0.55rem 0.9rem;
          border: 1px solid #dbe6f3;
          color: #2c4b72;
          vertical-align: top;
        }
        .legal-prose tr:nth-child(even) td { background: #f8fafc; }
      `}</style>
    </>
  );
}
