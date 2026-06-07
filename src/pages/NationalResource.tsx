import { Link } from "wouter";
import { useParams } from "wouter";
import { Phone, Mail, ArrowRight, CheckCircle2, ChevronDown } from "lucide-react";
import { useState } from "react";
import Layout from "@/components/Layout";
import { PrimaryCallButton, SecondaryButton, CtaBand } from "@/components/CallCTA";
import { useSeo, breadcrumbsLd, faqLd } from "@/hooks/useSeo";
import { PHONE_DISPLAY, EMAIL } from "@/lib/constants";
import { NAT_RESOURCE_BY_SLUG, type NatResourcePage } from "@/content/nationalResources";
import NotFound from "@/pages/not-found";

function FaqItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border border-border rounded-xl overflow-hidden">
      <button
        className="w-full text-left px-6 py-4 flex items-center justify-between gap-4 hover:bg-muted/40 transition-colors"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
      >
        <span className="font-semibold text-foreground text-sm leading-snug">{q}</span>
        <ChevronDown
          className={`w-4 h-4 text-muted-foreground flex-shrink-0 transition-transform duration-200 ${open ? "rotate-180" : ""}`}
        />
      </button>
      {open && (
        <div className="px-6 pb-5 pt-1 text-sm text-muted-foreground leading-relaxed border-t border-border">
          {a}
        </div>
      )}
    </div>
  );
}

export default function NationalResourcePage() {
  const { slug } = useParams<{ slug: string }>();
  const page: NatResourcePage | undefined = NAT_RESOURCE_BY_SLUG[slug ?? ""];

  if (!page) return <NotFound />;

  const canonicalPath = `/ressources/${page.slug}`;

  useSeo({
    title: page.seoTitle,
    description: page.seoDescription,
    path: canonicalPath,
    jsonLd: [
      breadcrumbsLd([
        { name: "Accueil", path: "/" },
        { name: "Services", path: "/services" },
        { name: page.h1, path: canonicalPath },
      ]),
      faqLd(page.faq),
    ],
  });

  return (
    <Layout>
      {/* HERO */}
      <section className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-primary/20 via-transparent to-transparent" />
        <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 lg:pt-22 pb-16 lg:pb-24">
          {/* Breadcrumb */}
          <nav className="text-xs text-slate-400 mb-6 flex items-center gap-1.5">
            <Link href="/" className="hover:text-white transition-colors">Accueil</Link>
            <span>/</span>
            <Link href="/services" className="hover:text-white transition-colors">Services</Link>
            <span>/</span>
            <span className="text-slate-200 font-medium">{page.h1}</span>
          </nav>

          {/* Badges */}
          <div className="flex flex-wrap gap-2 mb-6">
            {page.badges.map((b) => (
              <span key={b} className="inline-flex items-center px-3 py-1 bg-white/10 border border-white/20 rounded-full text-xs font-medium text-slate-200">
                {b}
              </span>
            ))}
          </div>

          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-semibold leading-[1.05] text-white mb-5">
            {page.h1}
          </h1>
          <p className="text-lg lg:text-xl text-slate-300 leading-relaxed max-w-3xl mb-10">
            {page.tagline}
          </p>

          <div className="flex flex-col sm:flex-row gap-3 mb-10">
            <a
              href="tel:+33661956495"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-primary text-white font-semibold rounded-full hover:bg-primary/90 transition-colors text-sm"
            >
              <Phone className="w-4 h-4" />
              {PHONE_DISPLAY} — Appel direct
            </a>
            <Link
              href={`/services/${page.serviceSlug}`}
              className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-white/10 border border-white/30 text-white font-semibold rounded-full hover:bg-white/20 transition-colors text-sm"
            >
              Voir le service {page.serviceLabel}
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="flex flex-wrap items-center gap-5 text-sm text-slate-400">
            <div className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-primary" />
              Premier échange offert
            </div>
            <div className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-primary" />
              100 % en ligne
            </div>
            <div className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-primary" />
              France entière
            </div>
          </div>
        </div>
      </section>

      {/* INTRO */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <p className="text-lg text-foreground/90 leading-relaxed border-l-4 border-primary pl-6 py-2">
          {page.intro}
        </p>
      </section>

      {/* SECTIONS */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pb-10">
        <div className="space-y-16">
          {page.sections.map((section, i) => (
            <div key={i}>
              <h2 className="font-serif text-2xl lg:text-3xl font-semibold text-foreground mb-6 leading-snug">
                {section.h2}
              </h2>
              <div className="space-y-4">
                {section.paragraphs.map((para, j) => (
                  <p key={j} className="text-foreground/90 leading-relaxed">
                    {para}
                  </p>
                ))}
              </div>
              {section.bullets && section.bullets.length > 0 && (
                <ul className="mt-5 space-y-2">
                  {section.bullets.map((b, k) => (
                    <li key={k} className="flex items-start gap-3 text-foreground/90 leading-relaxed">
                      <CheckCircle2 className="w-4 h-4 text-primary flex-shrink-0 mt-1" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* CTA BAND (mid-page) */}
      <section className="bg-primary/5 border-y border-primary/15 py-12 my-8">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div>
            <h2 className="font-serif text-xl font-semibold text-foreground mb-1">
              Besoin d'un accompagnement sur {page.serviceLabel.toLowerCase()} ?
            </h2>
            <p className="text-sm text-muted-foreground">Premier échange de 30 minutes offert — sans engagement.</p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 flex-shrink-0">
            <a
              href="tel:+33661956495"
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-primary text-white font-semibold rounded-full hover:bg-primary/90 transition-colors text-sm whitespace-nowrap"
            >
              <Phone className="w-4 h-4" />
              {PHONE_DISPLAY}
            </a>
            <Link
              href={`/services/${page.serviceSlug}`}
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-card border border-border text-foreground font-semibold rounded-full hover:border-primary hover:text-primary transition-colors text-sm whitespace-nowrap"
            >
              Voir le service
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h2 className="font-serif text-2xl lg:text-3xl font-semibold text-foreground mb-8">
          Questions fréquentes
        </h2>
        <div className="space-y-3">
          {page.faq.map((item, i) => (
            <FaqItem key={i} q={item.q} a={item.a} />
          ))}
        </div>
      </section>

      {/* CONTACT */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
        <div className="bg-slate-900 text-white rounded-2xl p-8 lg:p-10">
          <h2 className="font-serif text-2xl lg:text-3xl font-semibold mb-2">
            Discutons de votre projet
          </h2>
          <p className="text-slate-300 mb-8 text-sm">
            Premier échange de 30 minutes offert — je vous donne une estimation précise après avoir compris votre situation.
          </p>
          <div className="grid sm:grid-cols-2 gap-4 mb-8">
            <a
              href="tel:+33661956495"
              className="flex items-center gap-4 p-4 bg-white/10 border border-white/20 rounded-xl hover:bg-white/15 transition-colors"
            >
              <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center flex-shrink-0">
                <Phone className="w-5 h-5 text-white" />
              </div>
              <div>
                <div className="font-semibold text-white">{PHONE_DISPLAY}</div>
                <div className="text-xs text-slate-400">Appel direct — je réponds personnellement</div>
              </div>
            </a>
            <a
              href={`mailto:${EMAIL}`}
              className="flex items-center gap-4 p-4 bg-white/10 border border-white/20 rounded-xl hover:bg-white/15 transition-colors"
            >
              <div className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center flex-shrink-0">
                <Mail className="w-5 h-5 text-slate-300" />
              </div>
              <div>
                <div className="font-semibold text-white">{EMAIL}</div>
                <div className="text-xs text-slate-400">Réponse sous 24h</div>
              </div>
            </a>
          </div>
          <Link
            href={`/services/${page.serviceSlug}`}
            className="inline-flex items-center gap-2 text-sm text-slate-300 hover:text-white transition-colors"
          >
            Voir la page service complète →
          </Link>
        </div>
      </section>

      {/* RELATED */}
      <section className="bg-muted/40 py-10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-serif text-xl font-semibold text-foreground mb-5">
            Découvrir aussi
          </h2>
          <div className="flex flex-wrap gap-3">
            <Link href="/services/business-plan" className="inline-flex items-center px-4 py-2 bg-card border border-border rounded-full text-sm text-foreground hover:border-primary hover:text-primary transition-colors">
              Business plan
            </Link>
            <Link href="/services/previsionnel-financier" className="inline-flex items-center px-4 py-2 bg-card border border-border rounded-full text-sm text-foreground hover:border-primary hover:text-primary transition-colors">
              Prévisionnel financier
            </Link>
            <Link href="/services/etude-de-marche" className="inline-flex items-center px-4 py-2 bg-card border border-border rounded-full text-sm text-foreground hover:border-primary hover:text-primary transition-colors">
              Étude de marché
            </Link>
            <Link href="/services/pitch-deck" className="inline-flex items-center px-4 py-2 bg-card border border-border rounded-full text-sm text-foreground hover:border-primary hover:text-primary transition-colors">
              Pitch deck
            </Link>
            <Link href="/ressources/business-plan" className="inline-flex items-center px-4 py-2 bg-card border border-border rounded-full text-sm text-foreground hover:border-primary hover:text-primary transition-colors">
              Guide business plan
            </Link>
            <Link href="/ressources/zone-de-chalandise" className="inline-flex items-center px-4 py-2 bg-card border border-border rounded-full text-sm text-foreground hover:border-primary hover:text-primary transition-colors">
              Guide zone de chalandise
            </Link>
          </div>
        </div>
      </section>

      <CtaBand />
    </Layout>
  );
}
