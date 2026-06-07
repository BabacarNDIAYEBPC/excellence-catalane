import { useRoute, Link } from "wouter";
import Layout from "@/components/Layout";
import Breadcrumbs from "@/components/Breadcrumbs";
import FaqAccordion from "@/components/FaqAccordion";
import { PrimaryCallButton, CtaBand } from "@/components/CallCTA";
import { useSeo, breadcrumbsLd, faqLd } from "@/hooks/useSeo";
import { localBusinessLd } from "@/lib/seo-presets";
import { SITE_URL, BRAND, PHONE_DISPLAY, EMAIL_HREF } from "@/lib/constants";
import { SERVICE_BY_SLUG, SERVICES } from "@/content/services";
import { POSTS } from "@/content/posts";
import { Check, ArrowRight, Globe, ExternalLink, Clock } from "lucide-react";
import NotFound from "@/pages/not-found";

const categoryBlogMap: Record<string, string[]> = {
  "Accompagnement académique": ["Accompagnement"],
  "Études de marché": ["Études"],
};

const serviceToResourceSlug: Record<string, string> = {
  "business-plan": "business-plan",
  "previsionnel-financier": "previsionnel-financier",
  "etude-de-marche": "zone-de-chalandise",
  "pitch-deck": "pitch-deck",
};

export default function ServiceDetailPage() {
  const [, params] = useRoute("/services/:slug");
  const slug = params?.slug ?? "";
  const service = SERVICE_BY_SLUG[slug];
  if (!service) return <NotFound />;

  const blogCategories = categoryBlogMap[service.category] ?? [];
  const relatedPosts = POSTS
    .filter((p) => blogCategories.includes(p.category))
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, 3);

  const otherServices = SERVICES.filter((s) => s.slug !== service.slug && s.category === service.category).slice(0, 3);

  const serviceLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    description: service.seoDescription,
    provider: { "@type": "Organization", name: BRAND, url: SITE_URL },
    areaServed: { "@type": "Country", name: "France" },
    url: `${SITE_URL}/services/${service.slug}`,
  };

  useSeo({
    title: `${service.seoTitle} | ${BRAND}`,
    description: service.seoDescription,
    path: `/services/${service.slug}`,
    jsonLd: [
      serviceLd,
      localBusinessLd,
      breadcrumbsLd([
        { name: "Accueil", path: "/" },
        { name: "Services", path: "/services" },
        { name: service.shortTitle, path: `/services/${service.slug}` },
      ]),
      faqLd(service.faq),
    ],
  });

  return (
    <Layout>
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-10">
        <Breadcrumbs
          items={[
            { name: "Accueil", path: "/" },
            { name: "Services", path: "/services" },
            { name: service.shortTitle, path: `/services/${service.slug}` },
          ]}
        />
      </section>

      {/* HERO */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-16">
        <div className="flex flex-wrap items-center gap-2 mb-5">
          <span className="px-3 py-1 bg-primary/10 text-primary rounded-full text-xs font-semibold">
            {service.category}
          </span>
          <span className="inline-flex items-center gap-1 px-3 py-1 bg-muted border border-border rounded-full text-xs font-medium text-muted-foreground">
            <Globe className="w-3 h-3" /> France entière · 100% en ligne
          </span>
        </div>
        <h1 className="font-serif text-4xl lg:text-5xl xl:text-6xl font-semibold text-foreground leading-[1.05] mb-6">
          {service.h1}
        </h1>
        <p className="text-lg text-muted-foreground leading-relaxed max-w-3xl mb-8">
          {service.intro}
        </p>
        <div className="flex flex-col sm:flex-row gap-3">
          <PrimaryCallButton />
          <a
            href={EMAIL_HREF}
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 border border-border rounded-lg text-sm font-semibold text-foreground hover:border-primary hover:text-primary transition-colors"
          >
            Envoyer un e-mail
          </a>
        </div>
      </section>

      {/* LIVRABLES */}
      <section className="bg-muted/40 py-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            <div>
              <div className="text-xs font-semibold uppercase tracking-widest text-primary mb-3">Ce que vous obtenez</div>
              <h2 className="font-serif text-3xl font-semibold text-foreground mb-6">
                Livrables inclus dans la prestation
              </h2>
              <ul className="space-y-3">
                {service.livrables.map((l) => (
                  <li key={l} className="flex gap-3 text-foreground">
                    <Check className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                    <span>{l}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Pour qui */}
            <div>
              <div className="text-xs font-semibold uppercase tracking-widest text-primary mb-3">Pour qui</div>
              <h2 className="font-serif text-3xl font-semibold text-foreground mb-6">Ce service vous concerne si…</h2>
              <ul className="space-y-3">
                {service.pourQui.map((p) => (
                  <li key={p} className="flex gap-3 bg-card border border-border rounded-lg p-4">
                    <Check className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                    <span className="text-sm text-foreground">{p}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-xs font-semibold uppercase tracking-widest text-primary mb-3">Notre méthode</div>
        <h2 className="font-serif text-3xl font-semibold text-foreground mb-10">Comment ça se passe</h2>
        <div className="space-y-6">
          {service.process.map((step, i) => (
            <div key={step.num} className="flex gap-6 items-start">
              <div className="w-12 h-12 bg-primary text-primary-foreground rounded-xl flex items-center justify-center flex-shrink-0 font-mono text-sm font-bold">
                {step.num}
              </div>
              <div className="flex-1 bg-card border border-border rounded-xl p-5">
                <h3 className="font-serif text-lg font-semibold text-foreground mb-2">{step.titre}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{step.description}</p>
              </div>
              {i < service.process.length - 1 && (
                <div className="hidden" aria-hidden />
              )}
            </div>
          ))}
        </div>
      </section>

      {/* EXTERNAL TOOL */}
      {service.externalTool && (
        <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
          <div className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-2xl p-8 text-white">
            <div className="text-xs font-semibold uppercase tracking-widest text-secondary mb-3">Outil partenaire</div>
            <h2 className="font-serif text-2xl font-semibold text-white mb-3">{service.externalTool.name}</h2>
            <p className="text-slate-300 leading-relaxed mb-6 max-w-2xl">{service.externalTool.pitch}</p>
            <a
              href={service.externalTool.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-secondary text-slate-900 rounded-lg text-sm font-semibold hover:bg-secondary/90 transition-colors"
            >
              {service.externalTool.ctaLabel} <ExternalLink className="w-4 h-4" />
            </a>
          </div>
        </section>
      )}

      {/* TARIF + CONTACT */}
      <section className="bg-muted/40 py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-card border-2 border-primary rounded-2xl p-8 text-center">
            <div className="text-xs font-semibold uppercase tracking-widest text-primary mb-3">Tarif & contact</div>
            <h2 className="font-serif text-3xl font-semibold text-foreground mb-3">
              Devis gratuit sous 24h
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-6 max-w-xl mx-auto">
              Chaque mission est tarifée sur devis selon la complexité et le volume. Un premier échange de 30 minutes (offert, sans engagement) permet de cadrer votre besoin et de vous envoyer une proposition claire.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <PrimaryCallButton />
              <a
                href={EMAIL_HREF}
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 border border-border rounded-lg text-sm font-semibold text-foreground hover:border-primary hover:text-primary transition-colors"
              >
                Demande par e-mail
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-xs font-semibold uppercase tracking-widest text-primary mb-3">FAQ</div>
        <h2 className="font-serif text-3xl font-semibold text-foreground mb-8">
          Questions fréquentes — {service.shortTitle}
        </h2>
        <FaqAccordion items={service.faq} />
      </section>

      {/* LIEN RESSOURCE */}
      {serviceToResourceSlug[service.slug] && (
        <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pb-10">
          <Link
            href={`/ressources/${serviceToResourceSlug[service.slug]}`}
            className="group flex items-center justify-between gap-4 bg-primary/5 border border-primary/20 rounded-2xl px-7 py-5 hover:bg-primary/10 hover:border-primary/40 transition-all"
          >
            <div>
              <div className="text-xs font-semibold uppercase tracking-widest text-primary mb-1">Guide complet</div>
              <div className="font-serif text-lg font-semibold text-foreground group-hover:text-primary transition-colors">
                Tout comprendre sur {service.shortTitle.toLowerCase()} — méthode, erreurs à éviter, exemples
              </div>
              <div className="text-sm text-muted-foreground mt-1">
                Article de référence · ~4 000 mots · France entière
              </div>
            </div>
            <ArrowRight className="w-5 h-5 text-primary flex-shrink-0 group-hover:translate-x-1 transition-transform" />
          </Link>
        </section>
      )}

      {/* BLOG ARTICLES */}
      {relatedPosts.length > 0 && (
        <section className="bg-muted/40 py-16">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="font-serif text-2xl font-semibold text-foreground mb-6">Articles liés</h2>
            <div className="grid sm:grid-cols-3 gap-5">
              {relatedPosts.map((p) => (
                <Link
                  key={p.slug}
                  href={`/blog/${p.slug}`}
                  className="group bg-card border border-border rounded-xl overflow-hidden hover:border-primary hover:shadow-sm transition-all flex flex-col"
                >
                  <div className="aspect-[16/9] bg-muted overflow-hidden">
                    <img
                      src={`${import.meta.env.BASE_URL}${p.cover.replace(/^\//, "")}`}
                      alt={p.title}
                      width={480}
                      height={270}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-4 flex-1 flex flex-col">
                    <div className="flex items-center gap-2 mb-2 text-xs">
                      <span className="px-2 py-0.5 bg-secondary/20 text-slate-800 rounded-full font-medium">{p.category}</span>
                      <span className="text-muted-foreground flex items-center gap-1"><Clock className="w-3 h-3" />{p.readingMinutes} min</span>
                    </div>
                    <h3 className="font-serif text-base font-semibold text-foreground leading-snug group-hover:text-primary transition-colors line-clamp-2">{p.title}</h3>
                  </div>
                </Link>
              ))}
            </div>
            <div className="mt-6">
              <Link href="/blog" className="inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline">
                Tous les articles →
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* AUTRES SERVICES */}
      {otherServices.length > 0 && (
        <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <h2 className="font-serif text-2xl font-semibold text-foreground mb-6">Autres services</h2>
          <div className="grid sm:grid-cols-3 gap-4">
            {otherServices.map((s) => (
              <Link
                key={s.slug}
                href={`/services/${s.slug}`}
                className="bg-card border border-border rounded-lg p-5 hover:border-primary hover:shadow-sm transition-all"
              >
                <div className="text-xs text-primary font-semibold uppercase tracking-widest mb-1">Découvrir</div>
                <div className="font-serif text-lg font-semibold text-foreground">{s.shortTitle}</div>
                <div className="text-xs text-muted-foreground mt-1 line-clamp-2">{s.tagline}</div>
              </Link>
            ))}
          </div>
          <div className="mt-6">
            <Link href="/services" className="inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline">
              Tous les services → <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </section>
      )}

      <CtaBand
        title="Prêt à démarrer ?"
        subtitle={`Un premier échange de 30 minutes (offert) pour cadrer votre besoin. Appelez le ${PHONE_DISPLAY} ou écrivez-nous.`}
      />
    </Layout>
  );
}
