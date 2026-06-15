import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Users, Target, Award, Sparkles, Circle } from "lucide-react";
import { mergeSiteContent } from "@/data/siteContent";
import { fetchSiteContent } from "@/services/api";

const iconMap = {
  Users,
  Target,
  Award,
  Sparkles,
  Circle,
} as const;

export function AboutPage() {
  const [content, setContent] = useState(() => mergeSiteContent(null).aboutContent);

  useEffect(() => {
    let active = true;

    async function loadContent() {
      try {
        const response = await fetchSiteContent();
        if (active) {
          setContent(mergeSiteContent(response.data).aboutContent);
        }
      } catch (_error) {
        if (active) {
          setContent(mergeSiteContent(null).aboutContent);
        }
      }
    }

    loadContent();

    return () => {
      active = false;
    };
  }, []);

  return (
    <>
      <section className="bg-gradient-hero text-primary-foreground py-16 md:py-24">
        <div className="mx-auto max-w-4xl px-4 md:px-6 text-center">
          <span className="inline-flex rounded-full bg-white/10 backdrop-blur px-3 py-1 text-xs font-semibold uppercase tracking-wider border border-white/20">
            {content.badge}
          </span>
          <h1 className="mt-4 text-4xl md:text-6xl font-extrabold">
            {content.title}
          </h1>
          <p className="mt-5 text-lg text-white/80">
            {content.description}
          </p>
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-4 md:px-6 py-16 md:py-24 grid md:grid-cols-4 gap-5">
        {content.cards.map((card) => {
          const Icon = iconMap[card.icon as keyof typeof iconMap] || Circle;

          return (
          <div key={card.title} className="rounded-3xl bg-card border border-border p-6 hover-lift">
            <div className="h-12 w-12 rounded-2xl bg-gradient-accent grid place-items-center text-accent-foreground">
              <Icon className="h-6 w-6" />
            </div>
            <h3 className="mt-5 text-lg font-bold">{card.title}</h3>
            <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{card.description}</p>
          </div>
          );
        })}
      </section>
      <section className="mx-auto max-w-4xl px-4 md:px-6 pb-16 md:pb-24 text-center">
        <Link
          to={content.cta.href}
          className="inline-flex items-center gap-2 rounded-full bg-gradient-accent px-7 py-3 font-semibold text-accent-foreground shadow-soft hover:shadow-glow transition"
        >
          {content.cta.label}
        </Link>
      </section>
    </>
  );
}
