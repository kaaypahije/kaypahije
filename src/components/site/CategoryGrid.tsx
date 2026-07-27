import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  BedDouble,
  Building2,
  Car,
  Circle,
  Dumbbell,
  Flower2,
  GraduationCap,
  Laptop,
  Megaphone,
  PartyPopper,
  Plane,
  Scissors,
  Sofa,
  Stethoscope,
  Store,
  Shirt,
  Truck,
  UtensilsCrossed,
  Wrench,
} from "lucide-react";
import {
  allYashaswiniMartCategoryNames,
  getBrowsableCategories,
  getCategoryDisplayName,
  mapApiCategoryToSite,
  sortByPreferredCategoryOrder,
  type SiteCategory,
} from "@/data/businesses";
import { fetchCategories } from "@/services/api";

const iconMap = {
  UtensilsCrossed,
  BedDouble,
  Stethoscope,
  GraduationCap,
  Laptop,
  Shirt,
  Car,
  Truck,
  Scissors,
  Wrench,
  Dumbbell,
  Sofa,
  PartyPopper,
  Megaphone,
  Plane,
  Flower2,
  Building2,
  Store,
  Circle,
} as const;

type IconName = keyof typeof iconMap;

export function CategoryGrid({
  limit,
  mode = "default",
  onCategoryClick,
  activeCategory,
  excludeSlugs = [],
  showYashaswiniMartCard = false,
}: {
  limit?: number;
  mode?: "default" | "home";
  onCategoryClick?: (category: SiteCategory) => void;
  activeCategory?: string;
  excludeSlugs?: string[];
  showYashaswiniMartCard?: boolean;
}) {
  const [categories, setCategories] = useState<SiteCategory[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;

    async function load() {
      try {
        const response = await fetchCategories({ page: 1, limit: 200, status: "active" });
        if (!active) {
          return;
        }
        const mapped = sortByPreferredCategoryOrder(response.data, (category) => category.name).map(
          (category, index) => mapApiCategoryToSite(category, index),
        );
        setCategories(getBrowsableCategories(mapped));
      } catch (_error) {
        if (active) {
          setCategories([]);
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    load();

    return () => {
      active = false;
    };
  }, []);

  const excludedSlugSet = new Set(excludeSlugs.map((slug) => slug.toLowerCase()));
  const filteredCategories = categories.filter(
    (category) => !excludedSlugSet.has(category.slug.toLowerCase()),
  );
  const items = limit ? filteredCategories.slice(0, limit) : filteredCategories;
  const isHome = mode === "home";
  const gridClass = isHome
    ? "grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-5"
    : "grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3 md:gap-4";
  const skeletonCount = limit ?? (isHome ? 8 : 12);

  function renderCategoryIcon(category: SiteCategory, Icon: (typeof iconMap)[IconName]) {
    const sizeClass = isHome ? "h-16 w-16" : "h-14 w-14";

    if (category.image) {
      return (
        <div
          className={`${sizeClass} relative overflow-hidden rounded-2xl bg-white p-2 shadow-soft group-hover:scale-110 transition-transform`}
        >
          <div
            className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${category.color} grid place-items-center text-white`}
          >
            <Icon className={isHome ? "h-7 w-7" : "h-6 w-6"} />
          </div>
          <img
            src={category.image}
            alt={`${category.name} icon`}
            className="relative h-full w-full object-contain"
            onError={(event) => {
              event.currentTarget.style.display = "none";
            }}
          />
        </div>
      );
    }

    return (
      <div
        className={`rounded-2xl bg-gradient-to-br ${category.color} grid place-items-center text-white shadow-soft group-hover:scale-110 transition-transform ${sizeClass}`}
      >
        <Icon className={isHome ? "h-7 w-7" : "h-6 w-6"} />
      </div>
    );
  }

  function renderYashaswiniMartCard() {
    if (!showYashaswiniMartCard || loading) {
      return null;
    }

    return (
      <Link
        key="yashaswini-mart"
        to="/yashaswini-mart"
        className="col-span-full group relative overflow-hidden rounded-3xl border border-[#f1d6b2] bg-gradient-to-r from-[#fff8ef] via-[#fff3e5] to-[#ffe3c4] p-5 md:p-6 hover-lift"
      >
        <div
          className="absolute inset-0 opacity-60"
          style={{
            backgroundImage:
              "radial-gradient(circle at top right, rgba(245, 158, 11, 0.18) 0%, transparent 55%)",
          }}
        />
        <div className="relative flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-4">
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-amber-500 to-orange-600 text-white shadow-soft transition-transform duration-300 group-hover:scale-110">
              <Store className="h-7 w-7" />
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#d65f00]">
                Separate category
              </p>
              <h3 className="mt-1 text-xl font-extrabold text-[#25304d]">Yashaswini Mart</h3>
              <p className="mt-1 max-w-2xl text-sm text-[#5b6687]">
                Open the dedicated mart and browse {allYashaswiniMartCategoryNames.length} category
                groups in one place.
              </p>
            </div>
          </div>
          <div className="inline-flex items-center gap-2 self-start rounded-full bg-white/85 px-4 py-2 text-sm font-semibold text-[#25304d] shadow-sm md:self-auto">
            <Store className="h-4 w-4 text-[#d65f00]" />
            View Mart
          </div>
        </div>
      </Link>
    );
  }

  return (
    <div className={gridClass} aria-busy={loading}>
      {loading ? (
        Array.from({ length: skeletonCount }).map((_, index) => (
          <div
            key={`category-skeleton-${index}`}
            className={`group relative flex flex-col items-center justify-center rounded-2xl border border-border bg-card hover-lift ${
              isHome ? "min-h-[170px] gap-4 p-6" : "gap-3 p-5"
            }`}
            aria-hidden="true"
          >
            <div
              className={`${isHome ? "h-16 w-16" : "h-14 w-14"} rounded-2xl bg-secondary/70 shadow-soft`}
            />
            <div className={`h-4 rounded-full bg-secondary/70 ${isHome ? "w-28" : "w-20"}`} />
          </div>
        ))
      ) : (
        <>
          {items.length > 0 ? (
            items.map((c, i) => {
              const Icon = iconMap[c.icon as IconName] || Circle;
              const cardClass = `group relative flex flex-col items-center justify-center rounded-2xl bg-card border hover-lift ${
                activeCategory === c.slug || activeCategory === c.name
                  ? "border-accent shadow-glow"
                  : "border-border"
              } ${isHome ? "min-h-[170px] gap-4 p-6" : "gap-3 p-5"}`;

              if (onCategoryClick) {
                return (
                  <button
                    key={c.name}
                    type="button"
                    onClick={() => onCategoryClick(c)}
                    className={cardClass}
                    style={{ animationDelay: `${i * 30}ms` }}
                  >
                    {renderCategoryIcon(c, Icon)}
                    <p
                      className={`text-center text-foreground font-semibold ${
                        isHome ? "text-lg" : "text-sm"
                      }`}
                    >
                      {c.displayName || getCategoryDisplayName(c.name)}
                    </p>
                  </button>
                );
              }

              return (
                <Link
                  key={c.name}
                  to={`/listings?category=${encodeURIComponent(c.slug)}`}
                  className={cardClass}
                  style={{ animationDelay: `${i * 30}ms` }}
                >
                  {renderCategoryIcon(c, Icon)}
                  <p
                    className={`text-center text-foreground font-semibold ${
                      isHome ? "text-lg" : "text-sm"
                    }`}
                  >
                    {c.displayName || getCategoryDisplayName(c.name)}
                  </p>
                </Link>
              );
            })
          ) : !showYashaswiniMartCard ? (
            <div className="col-span-full rounded-2xl border border-border bg-card p-8 text-center text-sm text-muted-foreground">
              No categories available right now.
            </div>
          ) : null}
          {renderYashaswiniMartCard()}
        </>
      )}
    </div>
  );
}
