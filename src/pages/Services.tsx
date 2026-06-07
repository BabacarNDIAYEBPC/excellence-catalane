import { Link } from "wouter";
import Layout from "@/components/Layout";
import Breadcrumbs from "@/components/Breadcrumbs";
import { CtaBand } from "@/components/CallCTA";
import { useSeo, breadcrumbsLd } from "@/hooks/useSeo";
import { localBusinessLd } from "@/lib/seo-presets";
import { BRAND } from "@/lib/constants";
import { SERVICES } from "@/content/services";
import { FileText, BarChart2, BookMarked, Mic2, Map, ClipboardList, ArrowRight, Globe } from "lucide-react";

const serviceIcons: Record<string, any> = {
  "business-plan": FileText,
  "previsionnel-financier": BarChart2,
  memoire: BookMarked,
  "grand-oral": Mic2,
  "etude-de-marche": Map,
  "sondages-enquetes": ClipboardList,
};

const categoryColors: Record<string, string> = {
  "Accompagnement académique": "bg-primary/10 text-primary",
  "Études de marché": "bg-secondary/20 text-slate-800",
};

export default function ServicesPage() {
  useSeo({
    title: `Services — Business plan, mémoire, étude de marché | ${BRAND}`,
    description: `Rédaction de business plan, prévisionnel financier, mémoire de fin d'études, grand oral, étude de marché et sondages. Services 100% en ligne, France entière. ${BRAND}.`,
    path: "/services",
    jsonLd: [
      localBusinessLd,
      breadcrumbsLd([{ name: "Accueil", path: "/" }, { name: "Services", path: "/services" }]),
    ],
  });

  const accompagnement = SERVICES.filter((s) => s.category === "Accompagnement académique");
  const etudes = SERVICES.filter((s) => s.category === "Études de marché");

  return (
    <Layout>
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-10">
        <Breadcrumbs items={[{ name: "Accueil", path: "/" }, { name: "Services", path: "/services" }]} />
      </section>

      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-16">
        <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-primary/10 border border-primary/20 rounded-full text-xs font-semibold text-primary mb-6">
          <Globe className="w-3.5 h-3.5" />
          France entière · 100% en ligne
        </div>
        <h1 className="font-serif text-4xl lg:text-5xl font-semibold text-foreground leading-tight mb-6">
          Services d'accompagnement et d'expertise
        </h1>
        <p className="text-lg text-muted-foreground leading-relaxed max-w-3xl">
          Business plan, prévisionnel financier, mémoire de fin d'études, grand oral, étude de marché,
          sondages quantitatifs et enquêtes qualitatives. Des missions réalisées 100% en ligne,
          pour des porteurs de projet, des étudiants et des professionnels dans toute la France.
        </p>
      </section>

      {/* Accompagnement académique */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <div className="flex items-center gap-3 mb-8">
          <span className="px-3 py-1 bg-primary/10 text-primary rounded-full text-xs font-semibold uppercase tracking-widest">
            Accompagnement académique
          </span>
          <div className="h-px flex-1 bg-border" />
        </div>
        <div className="grid md:grid-cols-2 gap-6">
          {accompagnement.map((s) => {
            const Icon = serviceIcons[s.slug];
            return (
              <Link
                key={s.slug}
                href={`/services/${s.slug}`}
                className="group bg-card border border-border rounded-xl p-6 hover:border-primary hover:shadow-md transition-all flex flex-col"
              >
                <div className="flex items-start gap-4 mb-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0 group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                    <Icon className="w-6 h-6 text-primary group-hover:text-primary-foreground" />
                  </div>
                  <div>
                    <h2 className="font-serif text-xl font-semibold text-foreground group-hover:text-primary transition-colors mb-1">
                      {s.title}
                    </h2>
                  </div>
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed flex-1 mb-4">{s.tagline}</p>
                <div className="inline-flex items-center gap-1 text-sm font-medium text-primary">
                  Découvrir ce service <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Études de marché */}
      <section className="bg-muted/40 py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3 mb-8">
            <span className="px-3 py-1 bg-secondary/20 text-slate-800 rounded-full text-xs font-semibold uppercase tracking-widest">
              Études de marché
            </span>
            <div className="h-px flex-1 bg-border" />
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            {etudes.map((s) => {
              const Icon = serviceIcons[s.slug];
              return (
                <Link
                  key={s.slug}
                  href={`/services/${s.slug}`}
                  className="group bg-card border border-border rounded-xl p-6 hover:border-primary hover:shadow-md transition-all flex flex-col"
                >
                  <div className="flex items-start gap-4 mb-4">
                    <div className="w-12 h-12 bg-secondary/20 rounded-lg flex items-center justify-center flex-shrink-0 group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                      <Icon className="w-6 h-6 text-slate-700 group-hover:text-primary-foreground" />
                    </div>
                    <div>
                      <h2 className="font-serif text-xl font-semibold text-foreground group-hover:text-primary transition-colors mb-1">
                        {s.title}
                      </h2>
                    </div>
                  </div>
                  <p className="text-sm text-muted-foreground leading-relaxed flex-1 mb-4">{s.tagline}</p>
                  <div className="inline-flex items-center gap-1 text-sm font-medium text-primary">
                    Découvrir ce service <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                  </div>
                </Link>
              );
            })}
          </div>

          {/* MarketLens callout */}
          <div className="mt-10 bg-card border border-border rounded-xl p-6 flex flex-col sm:flex-row items-start sm:items-center gap-5">
            <div className="flex-1">
              <div className="text-xs font-semibold uppercase tracking-widest text-primary mb-1">Outil partenaire</div>
              <h3 className="font-serif text-lg font-semibold text-foreground mb-1">MarketLens — logiciel d'études de marché</h3>
              <p className="text-sm text-muted-foreground">Nos sondages et études de marché utilisent MarketLens : création de questionnaires, diffusion en ligne, analyse automatique des résultats.</p>
            </div>
            <a
              href="https://www.marketlens.fr"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-primary text-primary-foreground rounded-lg text-sm font-semibold hover:bg-primary/90 transition-colors shrink-0"
            >
              marketlens.fr <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>

      <CtaBand
        title="Un projet, une question ?"
        subtitle="Un appel de cinq minutes suffit pour savoir si je peux vous aider — et comment."
      />
    </Layout>
  );
}
