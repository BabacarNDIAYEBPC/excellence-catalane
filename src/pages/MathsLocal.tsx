import { Link } from "wouter";
import { useParams } from "wouter";
import { Phone, Mail, MapPin, CheckCircle2, ChevronDown } from "lucide-react";
import { useState } from "react";
import Layout from "@/components/Layout";
import { PrimaryCallButton, SecondaryButton, CtaBand } from "@/components/CallCTA";
import { useSeo, breadcrumbsLd, faqLd } from "@/hooks/useSeo";
import { SITE_URL, PHONE_DISPLAY, EMAIL } from "@/lib/constants";
import { MATHS_LOCAL_BY_SLUG, type MathsLocalPage } from "@/content/mathsLocal";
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

export default function MathsLocalPage() {
  const { slug } = useParams<{ slug: string }>();
  const page: MathsLocalPage | undefined = MATHS_LOCAL_BY_SLUG[slug ?? ""];

  if (!page) return <NotFound />;

  const canonicalPath = `/cours-maths/${page.slug}`;

  useSeo({
    title: page.seoTitle,
    description: page.seoDescription,
    path: canonicalPath,
    jsonLd: [
      breadcrumbsLd([
        { name: "Accueil", path: "/" },
        { name: "Maths", path: "/matieres/mathematiques" },
        { name: page.h1, path: canonicalPath },
      ]),
      faqLd(page.faq),
    ],
  });

  return (
    <Layout>
      {/* HERO */}
      <section className="relative overflow-hidden bg-gradient-to-br from-slate-50 via-white to-amber-50/30">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 lg:pt-20 pb-14 lg:pb-20">
          {/* Breadcrumb */}
          <nav className="text-xs text-muted-foreground mb-6 flex items-center gap-1.5">
            <Link href="/" className="hover:text-primary transition-colors">Accueil</Link>
            <span>/</span>
            <Link href="/matieres/mathematiques" className="hover:text-primary transition-colors">Mathématiques</Link>
            <span>/</span>
            <span className="text-foreground font-medium">{page.h1}</span>
          </nav>

          {/* Badges */}
          <div className="flex flex-wrap gap-2 mb-6">
            {page.badges.map((b) => (
              <span key={b} className="inline-flex items-center px-3 py-1 bg-secondary/15 border border-secondary/30 rounded-full text-xs font-semibold text-slate-800">
                {b}
              </span>
            ))}
          </div>

          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-semibold leading-[1.05] text-slate-900 mb-5">
            {page.h1}
          </h1>
          <p className="text-lg lg:text-xl text-slate-600 leading-relaxed max-w-3xl mb-8">
            {page.tagline}
          </p>

          <div className="flex flex-col sm:flex-row gap-3 mb-8">
            <PrimaryCallButton />
            <SecondaryButton href="/contact" label="Envoyer un message" />
          </div>

          <div className="flex flex-wrap items-center gap-5 text-sm text-muted-foreground">
            <div className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-primary" />
              Première séance offerte
            </div>
            <div className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-primary" />
              30 €/h, sans engagement
            </div>
            <div className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-primary" />
              À domicile ou en visio
            </div>
          </div>
        </div>
      </section>

      {/* INTRO */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <p className="text-lg text-foreground/90 leading-relaxed border-l-4 border-primary pl-6 py-2">
          {page.intro}
        </p>
      </section>

      {/* SECTIONS */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pb-8">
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

      {/* CONTACT CARD */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-card border border-border rounded-2xl p-8 lg:p-10">
          <h2 className="font-serif text-2xl lg:text-3xl font-semibold text-foreground mb-2">
            Prendre contact
          </h2>
          <p className="text-muted-foreground mb-8">
            Première séance de diagnostic offerte — sans engagement. Je réponds personnellement.
          </p>
          <div className="grid sm:grid-cols-2 gap-6 mb-8">
            <a
              href={`tel:+33661956495`}
              className="flex items-center gap-4 p-4 bg-primary/5 border border-primary/20 rounded-xl hover:bg-primary/10 transition-colors"
            >
              <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center flex-shrink-0">
                <Phone className="w-5 h-5 text-white" />
              </div>
              <div>
                <div className="font-semibold text-foreground">{PHONE_DISPLAY}</div>
                <div className="text-xs text-muted-foreground">Appel direct — je réponds personnellement</div>
              </div>
            </a>
            <a
              href={`mailto:${EMAIL}`}
              className="flex items-center gap-4 p-4 bg-muted/40 border border-border rounded-xl hover:bg-muted/60 transition-colors"
            >
              <div className="w-10 h-10 bg-muted rounded-lg flex items-center justify-center flex-shrink-0">
                <Mail className="w-5 h-5 text-muted-foreground" />
              </div>
              <div>
                <div className="font-semibold text-foreground">{EMAIL}</div>
                <div className="text-xs text-muted-foreground">Réponse sous 24h</div>
              </div>
            </a>
          </div>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <MapPin className="w-4 h-4 text-primary" />
            <span>Perpignan & tout le 66 — à domicile ou en visioconférence</span>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <h2 className="font-serif text-2xl lg:text-3xl font-semibold text-foreground mb-8">
          Questions fréquentes
        </h2>
        <div className="space-y-3">
          {page.faq.map((item, i) => (
            <FaqItem key={i} q={item.q} a={item.a} />
          ))}
        </div>
      </section>

      {/* RELATED */}
      <section className="bg-muted/40 py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-serif text-xl font-semibold text-foreground mb-6">
            Découvrir aussi
          </h2>
          <div className="flex flex-wrap gap-3">
            <Link href="/matieres/mathematiques" className="inline-flex items-center px-4 py-2 bg-card border border-border rounded-full text-sm text-foreground hover:border-primary hover:text-primary transition-colors">
              Cours de maths à Perpignan
            </Link>
            <Link href="/cours-maths/terminale-perpignan" className="inline-flex items-center px-4 py-2 bg-card border border-border rounded-full text-sm text-foreground hover:border-primary hover:text-primary transition-colors">
              Maths terminale
            </Link>
            <Link href="/cours-maths/premiere-perpignan" className="inline-flex items-center px-4 py-2 bg-card border border-border rounded-full text-sm text-foreground hover:border-primary hover:text-primary transition-colors">
              Maths première
            </Link>
            <Link href="/cours-maths/soutien-scolaire-perpignan" className="inline-flex items-center px-4 py-2 bg-card border border-border rounded-full text-sm text-foreground hover:border-primary hover:text-primary transition-colors">
              Soutien scolaire
            </Link>
            <Link href="/cours-maths/professeur-maths-perpignan" className="inline-flex items-center px-4 py-2 bg-card border border-border rounded-full text-sm text-foreground hover:border-primary hover:text-primary transition-colors">
              Professeur de maths
            </Link>
            <Link href="/tarifs" className="inline-flex items-center px-4 py-2 bg-card border border-border rounded-full text-sm text-foreground hover:border-primary hover:text-primary transition-colors">
              Tarifs
            </Link>
          </div>
        </div>
      </section>

      <CtaBand />
    </Layout>
  );
}
