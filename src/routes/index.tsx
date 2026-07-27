import { Link } from "react-router-dom";
import { lazy, Suspense, useEffect, useState } from "react";
import { BadgeCheck, MapPin, Search, TrendingUp, Users } from "lucide-react";
import { DeferredSection } from "@/components/site/DeferredSection";
import { defaultHeroSlides, mergeHeroSettings } from "@/data/hero";
import { mergeSiteContent } from "@/data/siteContent";
import { fetchHeroSettings, fetchSiteContent } from "@/services/api";
import type { HeroSettings } from "@/types/directory";

const HomeDiscoverySections = lazy(() =>
  import("@/components/site/HomeDiscoverySections").then((module) => ({
    default: module.HomeDiscoverySections,
  })),
);

const trendingSearches = [
  "AC Repair",
  "Birthday Cakes",
  "Dentists",
  "Driving Schools",
  "PG Hostels",
  "Wedding Photographers",
];

const stats = [
  { value: "35,000", label: "Happy Users", icon: Users },
  { value: "1,000+", label: "Total Listings", icon: BadgeCheck },
];

function listingsUrl(params: { q?: string; city?: string }) {
  const search = new URLSearchParams();
  if (params.q) search.set("q", params.q);
  if (params.city) search.set("city", params.city);
  const q = search.toString();
  return q ? `/listings?${q}` : "/listings";
}

export function HomePage() {
  const [city, setCity] = useState("");
  const [query, setQuery] = useState("");
  const [cityOptions, setCityOptions] = useState(() => mergeSiteContent(null).homeContent.cityOptions);
  const [heroSettings, setHeroSettings] = useState<HeroSettings | null | undefined>(undefined);
  const [loadDiscoverySections, setLoadDiscoverySections] = useState(false);
  const heroSlides =
    heroSettings && heroSettings !== null ? mergeHeroSettings(heroSettings).slides : defaultHeroSlides;
  const heroBanner =
    heroSettings === undefined
      ? defaultHeroSlides[1]
      : heroSettings?.heroBannerPrimary
      ? heroSlides[0]
      : heroSettings?.heroBannerSecondary
        ? heroSlides[1]
        : null;

  useEffect(() => {
    let active = true;

    async function loadCityOptions() {
      try {
        const response = await fetchSiteContent();
        if (active) {
          setCityOptions(mergeSiteContent(response.data).homeContent.cityOptions);
        }
      } catch (_error) {
        if (active) {
          setCityOptions(mergeSiteContent(null).homeContent.cityOptions);
        }
      }
    }

    loadCityOptions();

    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    let active = true;

    async function loadHeroSettings() {
      try {
        const response = await fetchHeroSettings();
        if (active) {
          setHeroSettings(response.data);
        }
      } catch (_error) {
        if (active) {
          setHeroSettings(null);
        }
      }
    }

    loadHeroSettings();

    return () => {
      active = false;
    };
  }, []);

  return (
    <>
      <section className="relative overflow-visible bg-gradient-hero text-primary-foreground">
        <div
          className="absolute inset-0 opacity-30"
          style={{
            backgroundImage:
              "radial-gradient(circle at 20% 20%, oklch(0.78 0.17 55 / 0.4) 0%, transparent 40%), radial-gradient(circle at 80% 80%, oklch(0.45 0.16 280 / 0.5) 0%, transparent 50%)",
          }}
        />
        <div className="relative mx-auto max-w-[120rem] px-0 pb-8">
          <div className="relative w-full animate-fade-up overflow-hidden bg-white shadow-soft">
            {heroBanner ? (
              <>
                <img
                  src={heroBanner.heroImage}
                  alt={heroBanner.headingTop}
                  className="block h-auto w-full"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-black/0 via-black/0 to-[#1e2b6f]/10" />
              </>
            ) : (
              <div aria-hidden="true" className="aspect-[16/9] w-full bg-white" />
            )}
          </div>

          <div
            className="mx-auto mt-5 max-w-4xl animate-fade-up px-4 md:mt-7 md:px-6"
            style={{ animationDelay: "100ms" }}
          >
            <div className="rounded-3xl glass shadow-glow p-2 md:p-3 flex flex-col md:flex-row gap-2">
              <div className="flex items-center gap-2 px-4 py-3 md:border-r border-border md:w-48">
                <MapPin className="h-5 w-5 text-accent shrink-0" />
                <select
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="bg-transparent text-foreground font-medium text-sm focus:outline-none w-full"
                >
                  <option value="">All Cities</option>
                  {cityOptions.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>
              <div className="flex items-center gap-2 px-4 py-3 flex-1">
                <Search className="h-5 w-5 text-muted-foreground shrink-0" />
                <input
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search 'restaurants', 'AC repair', 'doctors'..."
                  className="bg-transparent text-foreground placeholder:text-muted-foreground text-sm w-full focus:outline-none"
                />
              </div>
              <Link
                to={listingsUrl({ q: query, city })}
                className="inline-flex items-center justify-center gap-2 rounded-2xl bg-gradient-accent px-6 py-3 font-semibold text-accent-foreground shadow-soft hover:shadow-glow transition-all"
              >
                <Search className="h-4 w-4" /> Search
              </Link>
            </div>
            <div className="mt-5 flex flex-wrap items-center justify-center gap-2 text-sm">
              <span className="text-white/70 inline-flex items-center gap-1.5">
                <TrendingUp className="h-3.5 w-3.5" /> Trending:
              </span>
              {trendingSearches.map((t) => (
                <Link
                  key={t}
                  to={listingsUrl({ q: t })}
                  className="rounded-full bg-white/10 hover:bg-white/20 backdrop-blur border border-white/15 px-3 py-1 text-xs font-medium transition"
                >
                  {t}
                </Link>
              ))}
            </div>
          </div>

          <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-3xl mx-auto">
            {stats.map((s, i) => (
              <div
                key={s.label}
                className="group glass rounded-2xl p-4 text-center animate-fade-up transition-all duration-300 hover:-translate-y-1 hover:scale-[1.02] hover:shadow-glow"
                style={{ animationDelay: `${i * 80}ms` }}
              >
                <s.icon className="h-5 w-5 text-accent mx-auto transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:scale-110" />
                <p className="mt-2 text-2xl md:text-3xl font-extrabold text-foreground">
                  {s.value}
                </p>
                <p className="text-xs text-muted-foreground mt-0.5">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <DeferredSection
        onVisible={() => setLoadDiscoverySections(true)}
        className="deferred-home-discovery"
        placeholder={
          <div className="mx-auto max-w-7xl px-4 py-10 md:px-6">
            <div className="rounded-3xl border border-border bg-card p-8 text-center text-sm text-muted-foreground">
              Categories and listings load as you scroll.
            </div>
          </div>
        }
      >
        {loadDiscoverySections ? (
          <Suspense
            fallback={
              <div className="mx-auto max-w-7xl px-4 py-10 md:px-6">
                <div className="rounded-3xl border border-border bg-card p-8 text-center text-sm text-muted-foreground">
                  Loading categories and listings...
                </div>
              </div>
            }
          >
            <HomeDiscoverySections />
          </Suspense>
        ) : null}
      </DeferredSection>
    </>
  );
}
