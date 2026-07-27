import { Link, useNavigate } from "react-router-dom";
import { ArrowRight, BadgeCheck, Heart, Quote, Shield, Star, Zap } from "lucide-react";
import { useEffect, useState } from "react";
import { BusinessCard } from "@/components/site/BusinessCard";
import { CategorySubcategoryDialog } from "@/components/site/CategorySubcategoryDialog";
import { CategoryGrid } from "@/components/site/CategoryGrid";
import { DeferredSection } from "@/components/site/DeferredSection";
import {
  mapApiBusinessToSite,
  type Business,
  type SiteCategory,
  type SiteSubcategory,
} from "@/data/businesses";
import { fetchBusinesses } from "@/services/api";

const features = [
  {
    icon: BadgeCheck,
    title: "Verified Listings",
    desc: "Every business is verified by our team for authenticity.",
  },
  {
    icon: Zap,
    title: "Lightning Fast Search",
    desc: "Find what you need in seconds with smart filters.",
  },
  {
    icon: Shield,
    title: "Trusted Reviews",
    desc: "Real reviews from real customers you can trust.",
  },
  {
    icon: Heart,
    title: "Made for India",
    desc: "Built with Indian local businesses & customers in mind.",
  },
];

const testimonials = [
  {
    name: "Priya S.",
    role: "Pune",
    text: "Found the best interior designer in my city within minutes. Loved the experience!",
    rating: 5,
  },
  {
    name: "Rahul M.",
    role: "Mumbai",
    text: "Booked a hospital appointment seamlessly. Verified listings give peace of mind.",
    rating: 5,
  },
  {
    name: "Anita K.",
    role: "Bengaluru",
    text: "As a small business owner, Kay Pahije brought me 3x more leads in a month.",
    rating: 5,
  },
];

export function HomeDiscoverySections() {
  const navigate = useNavigate();
  const [featuredCards, setFeaturedCards] = useState<Business[]>([]);
  const [trendingCards, setTrendingCards] = useState<Business[]>([]);
  const [yashaswiniCards, setYashaswiniCards] = useState<Business[]>([]);
  const [listingsLoading, setListingsLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState<SiteCategory | null>(null);

  useEffect(() => {
    let active = true;

    async function loadListings() {
      try {
        setListingsLoading(true);
        const [featuredResponse, yashaswiniResponse, trendingResponse] = await Promise.allSettled([
          fetchBusinesses({
            page: 1,
            limit: 48,
            status: "active",
            featured: "true",
            yashaswini: false,
          }),
          fetchBusinesses({
            page: 1,
            limit: 48,
            status: "active",
            featured: "true",
            yashaswini: true,
          }),
          fetchBusinesses({
            page: 1,
            limit: 48,
            status: "active",
            trending: "true",
            yashaswini: false,
          }),
        ]);

        if (!active) {
          return;
        }

        const apiFeatured =
          featuredResponse.status === "fulfilled"
            ? featuredResponse.value.data.map(mapApiBusinessToSite)
            : [];
        const apiYashaswini =
          yashaswiniResponse.status === "fulfilled"
            ? yashaswiniResponse.value.data.map(mapApiBusinessToSite)
            : [];
        const apiTrending =
          trendingResponse.status === "fulfilled"
            ? trendingResponse.value.data.map(mapApiBusinessToSite)
            : [];

        setFeaturedCards(apiFeatured.filter((item) => !item.isYashaswiniMart).slice(0, 8));
        setTrendingCards(apiTrending.filter((item) => !item.isYashaswiniMart).slice(0, 8));
        setYashaswiniCards(
          apiYashaswini
            .filter((item) => item.isYashaswiniMart && item.featured)
            .slice(0, 8),
        );
      } catch (_error) {
        if (active) {
          setFeaturedCards([]);
          setTrendingCards([]);
          setYashaswiniCards([]);
        }
      } finally {
        if (active) {
          setListingsLoading(false);
        }
      }
    }

    loadListings();

    return () => {
      active = false;
    };
  }, []);

  const handleCategoryClick = (category: SiteCategory) => {
    setSelectedCategory(category);
  };

  const handleSubcategoryClick = (subcategory: SiteSubcategory) => {
    if (!selectedCategory) {
      return;
    }

    const params = new URLSearchParams({
      category: selectedCategory.slug,
      subcategory: subcategory.slug,
    });

    navigate(`/listings?${params.toString()}`);
    setSelectedCategory(null);
  };

  return (
    <>
      <CategorySubcategoryDialog
        category={selectedCategory}
        open={Boolean(selectedCategory)}
        onClose={() => setSelectedCategory(null)}
        onChooseSubcategory={handleSubcategoryClick}
      />

      <section className="mx-auto max-w-7xl px-4 md:px-6 pt-16 md:pt-24 pb-8 md:pb-10">
        <SectionHeader
          eyebrow="Explore"
          title="Browse by Category"
          subtitle="Pick a category and browse the matching business cards."
        />
        <div className="mt-10">
          <CategoryGrid limit={8} mode="home" onCategoryClick={handleCategoryClick} />
        </div>
        <div className="mt-8 flex justify-center">
          <Link
            to="/categories"
            className="inline-flex items-center gap-2 rounded-full bg-gradient-accent px-6 py-3 text-sm font-semibold text-accent-foreground shadow-soft hover:shadow-glow transition-all"
          >
            Explore More <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      <DeferredSection
        className="mx-auto max-w-7xl px-4 md:px-6 pt-4 md:pt-6 pb-12 md:pb-16"
        placeholder={
          <div className="rounded-2xl border border-border bg-card p-8 text-center text-sm text-muted-foreground">
            Yashaswini Mart listings load when needed.
          </div>
        }
      >
        <section>
          <h2 className="text-center text-3xl md:text-4xl lg:text-5xl font-extrabold text-foreground">
            Yashaswini Mart
          </h2>
          <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {listingsLoading ? (
              <div className="col-span-full rounded-2xl border border-border bg-card p-8 text-center text-muted-foreground">
                Loading Yashaswini Mart listings...
              </div>
            ) : yashaswiniCards.length > 0 ? (
              yashaswiniCards.slice(0, 4).map((b, i) => <BusinessCard key={b.id} b={b} index={i} />)
            ) : (
              <div className="col-span-full rounded-2xl border border-border bg-card p-8 text-center text-muted-foreground">
                No Yashaswini Mart listings available yet.
              </div>
            )}
          </div>
          <div className="mt-8 flex justify-center">
            <Link
              to="/yashaswini-mart"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-accent px-6 py-3 text-sm font-semibold text-accent-foreground shadow-soft hover:shadow-glow transition-all"
            >
              Explore More <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </section>
      </DeferredSection>

      <DeferredSection
        className="mx-auto max-w-7xl px-4 md:px-6 pt-4 md:pt-2 pb-12 md:pb-16"
        placeholder={
          <div className="rounded-2xl border border-border bg-card p-8 text-center text-sm text-muted-foreground">
            Featured listings load after the first section.
          </div>
        }
      >
        <section>
          <h2 className="text-center text-3xl md:text-4xl lg:text-5xl font-extrabold text-foreground">
            Featured Listings
          </h2>
          <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {listingsLoading ? (
              <div className="col-span-full rounded-2xl border border-border bg-card p-8 text-center text-muted-foreground">
                Loading featured listings...
              </div>
            ) : featuredCards.length > 0 ? (
              featuredCards.map((b, i) => <BusinessCard key={b.id} b={b} index={i} />)
            ) : (
              <div className="col-span-full rounded-2xl border border-border bg-card p-8 text-center text-muted-foreground">
                No featured listings available yet.
              </div>
            )}
          </div>
        </section>
      </DeferredSection>

      <DeferredSection
        className="mx-auto max-w-7xl px-4 md:px-6 pt-8 md:pt-10 pb-16 md:pb-24"
        placeholder={
          <div className="rounded-2xl border border-border bg-card p-8 text-center text-sm text-muted-foreground">
            Trending listings load when you scroll.
          </div>
        }
      >
        <section>
          <SectionHeader
            eyebrow="Popular near you"
            title="Trending in Your City"
            subtitle="What people are searching for right now."
          />
          <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {listingsLoading ? (
              <div className="col-span-full rounded-2xl border border-border bg-card p-8 text-center text-muted-foreground">
                Loading trending listings...
              </div>
            ) : trendingCards.length > 0 ? (
              trendingCards.map((b, i) => <BusinessCard key={b.id} b={b} index={i} />)
            ) : (
              <div className="col-span-full rounded-2xl border border-border bg-card p-8 text-center text-muted-foreground">
                No trending listings available yet.
              </div>
            )}
          </div>
        </section>
      </DeferredSection>

      <DeferredSection
        className="mx-auto max-w-7xl px-4 md:px-6 py-16 md:py-24"
        placeholder={
          <div className="rounded-3xl border border-border bg-card p-8 text-center text-sm text-muted-foreground">
            Trust and feature sections load later.
          </div>
        }
      >
        <section>
          <SectionHeader
            eyebrow="Why Kay Pahije"
            title="Built for trust. Designed for you."
            subtitle="A modern business directory that puts quality, transparency and speed first."
          />
          <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {features.map((f, i) => (
              <div
                key={f.title}
                className="group rounded-3xl bg-card border border-border p-6 hover-lift animate-fade-up"
                style={{ animationDelay: `${i * 80}ms` }}
              >
                <div className="h-12 w-12 rounded-2xl bg-gradient-accent grid place-items-center text-accent-foreground shadow-soft group-hover:scale-110 transition-transform">
                  <f.icon className="h-6 w-6" />
                </div>
                <h3 className="mt-5 text-lg font-bold">{f.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </section>
      </DeferredSection>

      <DeferredSection
        className="bg-primary text-primary-foreground py-16 md:py-24 relative overflow-hidden"
        placeholder={
          <div className="mx-auto max-w-7xl px-4 md:px-6">
            <div className="rounded-3xl border border-white/10 bg-white/5 p-8 text-center text-sm text-white/70">
              Testimonials load after the page settles.
            </div>
          </div>
        }
      >
        <section>
          <div
            className="absolute inset-0 opacity-20"
            style={{
              backgroundImage:
                "radial-gradient(circle at 80% 20%, oklch(0.78 0.17 55 / 0.5) 0%, transparent 50%)",
            }}
          />
          <div className="relative mx-auto max-w-7xl px-4 md:px-6">
            <SectionHeader eyebrow="Loved by thousands" title="What our users say" inverted />
            <div className="mt-12 grid md:grid-cols-3 gap-5">
              {testimonials.map((t, i) => (
                <div
                  key={i}
                  className="rounded-3xl bg-white/5 backdrop-blur border border-white/10 p-6 animate-fade-up"
                  style={{ animationDelay: `${i * 80}ms` }}
                >
                  <Quote className="h-8 w-8 text-accent" />
                  <p className="mt-4 text-base leading-relaxed text-white/90">"{t.text}"</p>
                  <div className="mt-6 flex items-center justify-between">
                    <div>
                      <p className="font-semibold">{t.name}</p>
                      <p className="text-xs text-white/60">{t.role}</p>
                    </div>
                    <div className="flex gap-0.5">
                      {Array.from({ length: t.rating }).map((_, j) => (
                        <Star key={j} className="h-4 w-4 fill-accent text-accent" />
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </DeferredSection>

      <DeferredSection
        className="mx-auto max-w-7xl px-4 md:px-6 mt-8 md:mt-12 pb-16 md:pb-24"
        placeholder={
          <div className="rounded-4xl border border-border bg-card p-8 text-center text-sm text-muted-foreground">
            Radio and final CTA load at the end.
          </div>
        }
      >
        <section>
          <div className="rounded-4xl bg-gradient-accent p-8 md:p-14 text-accent-foreground text-center shadow-glow">
            <span className="inline-flex items-center rounded-full border border-white/30 bg-white/15 px-4 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-white/90">
              Live Radio
            </span>
            <h2 className="mt-4 text-3xl md:text-5xl font-extrabold">
              Tune in to Radio Parbhani 90.8 FM
            </h2>
            <p className="mt-4 max-w-xl mx-auto text-accent-foreground/90">
              Live music, local updates, and community stories from Parbhani.
            </p>
            <div className="mt-7 flex flex-wrap justify-center gap-3">
              <a
                href="https://liveradios.in/radio-parbhani-90-8.html"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-primary text-primary-foreground px-7 py-3 font-semibold shadow-soft hover:bg-primary-glow transition"
              >
                Listen Live <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </section>
      </DeferredSection>
    </>
  );
}

function SectionHeader({
  eyebrow,
  title,
  subtitle,
  align = "center",
  inverted = false,
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: "center" | "left";
  inverted?: boolean;
}) {
  return (
    <div className={align === "center" ? "text-center max-w-2xl mx-auto" : "max-w-2xl"}>
      {eyebrow && (
        <span
          className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-wider ${inverted ? "bg-white/10 text-accent-glow" : "bg-accent/10 text-accent"}`}
        >
          {eyebrow}
        </span>
      )}
      <h2
        className={`mt-3 text-3xl md:text-4xl lg:text-5xl font-extrabold ${inverted ? "text-white" : "text-foreground"}`}
      >
        {title}
      </h2>
      {subtitle && (
        <p className={`mt-3 text-base ${inverted ? "text-white/70" : "text-muted-foreground"}`}>
          {subtitle}
        </p>
      )}
    </div>
  );
}
