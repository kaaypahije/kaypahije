import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { Search, MapPin, SlidersHorizontal } from "lucide-react";
import { BusinessCard } from "@/components/site/BusinessCard";
import {
  getBrowsableCategories,
  getCategoryDisplayName,
  normalizePlaceName,
  mapApiBusinessToSite,
  mapApiCategoryToSite,
  mapApiSubcategoryToSite,
  sortByPreferredCategoryOrder,
  type Business,
  type SiteCategory,
  type SiteSubcategory,
} from "@/data/businesses";
import { mergeSiteContent } from "@/data/siteContent";
import {
  fetchBusinesses,
  fetchCategories,
  fetchSiteContent,
  fetchSubcategoriesByCategory,
} from "@/services/api";

function slugifyText(value: string) {
  return value
    .toLowerCase()
    .replace(/&/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function normalizeCity(value: string | null) {
  const normalized = normalizePlaceName(value);
  return normalized && normalized.toLowerCase() !== "all cities" ? normalized : "";
}

export function ListingsPage() {
  const [searchParams] = useSearchParams();
  const [q, setQ] = useState(searchParams.get("q") ?? "");
  const [city, setCity] = useState(normalizeCity(searchParams.get("city")));
  const [category, setCategory] = useState(searchParams.get("category") ?? "");
  const [subcategory, setSubcategory] = useState(searchParams.get("subcategory") ?? "");
  const [showFilters, setShowFilters] = useState(false);
  const [cityOptions, setCityOptions] = useState(
    () => mergeSiteContent(null).homeContent.cityOptions,
  );
  const [categories, setCategories] = useState<SiteCategory[]>([]);
  const [subcategories, setSubcategories] = useState<SiteSubcategory[]>([]);
  const [categoriesLoaded, setCategoriesLoaded] = useState(false);
  const [subcategoriesLoading, setSubcategoriesLoading] = useState(false);
  const [businesses, setBusinesses] = useState<Business[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setQ(searchParams.get("q") ?? "");
    setCity(normalizeCity(searchParams.get("city")));
    setCategory(searchParams.get("category") ?? "");
    setSubcategory(searchParams.get("subcategory") ?? "");
  }, [searchParams]);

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

    async function loadCategories() {
      try {
        const response = await fetchCategories({ page: 1, limit: 200, status: "active" });
        if (!active) {
          return;
        }
        const browsableCategories = getBrowsableCategories(
          sortByPreferredCategoryOrder(response.data, (item) => item.name).map((item, index) =>
            mapApiCategoryToSite(item, index),
          ),
        );
        setCategories(browsableCategories);
      } catch (_error) {
        if (active) {
          setCategories([]);
        }
      } finally {
        if (active) {
          setCategoriesLoaded(true);
        }
      }
    }

    loadCategories();

    return () => {
      active = false;
    };
  }, []);

  const selectedCategory = useMemo(() => {
    const lowered = category.trim().toLowerCase();
    if (!lowered) {
      return null;
    }

    return (
      categories.find(
        (item) => item.slug.toLowerCase() === lowered || item.name.toLowerCase() === lowered,
      ) || null
    );
  }, [categories, category]);

  const availableCityOptions = useMemo(() => {
    const values = new Map<string, string>();

    for (const option of cityOptions) {
      const normalized = normalizePlaceName(option);
      if (!normalized || normalized.toLowerCase() === "all cities") {
        continue;
      }
      values.set(normalized.toLowerCase(), normalized);
    }

    if (city) {
      const normalized = normalizePlaceName(city);
      if (normalized && normalized.toLowerCase() !== "all cities") {
        values.set(normalized.toLowerCase(), normalized);
      }
    }

    return Array.from(values.values());
  }, [city, cityOptions]);

  useEffect(() => {
    if (!selectedCategory) {
      setSubcategories([]);
      setSubcategoriesLoading(false);
      return;
    }

    const currentSelectedCategory = selectedCategory;
    let active = true;

    async function loadSubcategories() {
      try {
        setSubcategoriesLoading(true);
        const response = await fetchSubcategoriesByCategory(currentSelectedCategory.id);
        if (!active) {
          return;
        }

        const mapped = response.data.map(mapApiSubcategoryToSite);
        setSubcategories(mapped);
      } catch (_error) {
        if (active) {
          setSubcategories([]);
        }
      } finally {
        if (active) {
          setSubcategoriesLoading(false);
        }
      }
    }

    loadSubcategories();

    return () => {
      active = false;
    };
  }, [selectedCategory]);

  const selectedSubcategory = useMemo(() => {
    const lowered = subcategory.trim().toLowerCase();
    if (!lowered) {
      return null;
    }

    return (
      subcategories.find(
        (item) => item.slug.toLowerCase() === lowered || item.name.toLowerCase() === lowered,
      ) || null
    );
  }, [subcategories, subcategory]);
  const selectedSubcategoryId = selectedSubcategory?.id;

  useEffect(() => {
    if (!categoriesLoaded) {
      return;
    }

    let active = true;

    async function loadBusinesses() {
      try {
        setLoading(true);
        const subcategoryId =
          selectedSubcategoryId && selectedSubcategoryId > 0 ? selectedSubcategoryId : undefined;

        const response = await fetchBusinesses({
          page: 1,
          limit: 300,
          status: "active",
          search: q,
          categoryId: selectedCategory?.id,
          subcategoryId,
          yashaswini: false,
        });

        if (!active) {
          return;
        }

        setBusinesses(response.data.map(mapApiBusinessToSite));
      } catch (_error) {
        if (active) {
          setBusinesses([]);
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    const timer = setTimeout(loadBusinesses, 250);
    return () => {
      active = false;
      clearTimeout(timer);
    };
  }, [categoriesLoaded, q, city, selectedCategory?.id, selectedSubcategoryId]);

  const filtered = useMemo(() => {
    const normalizedQuery = q.trim().toLowerCase();
    const normalizedCategory = category.trim().toLowerCase();
    const normalizedSubcategory = subcategory.trim().toLowerCase();

    return businesses.filter((business) => {
      if (business.isYashaswiniMart) {
        return false;
      }

      if (normalizedQuery) {
        const haystack =
          `${business.name} ${business.description} ${business.category} ${business.tags.join(" ")}`.toLowerCase();
        if (!haystack.includes(normalizedQuery)) {
          return false;
        }
      }

      if (normalizedCategory) {
        const businessCategorySlug = slugifyText(business.category);
        if (
          businessCategorySlug !== normalizedCategory &&
          business.category.toLowerCase() !== normalizedCategory
        ) {
          return false;
        }
      }

      if (normalizedSubcategory) {
        const businessSubcategorySlug = slugifyText(business.subcategory || "");
        const businessSubcategoryName = (business.subcategory || "").toLowerCase();

        if (
          businessSubcategorySlug !== normalizedSubcategory &&
          businessSubcategoryName !== normalizedSubcategory
        ) {
          return false;
        }
      }

      if (city && normalizePlaceName(business.city) !== normalizePlaceName(city)) {
        return false;
      }

      return true;
    });
  }, [businesses, q, city, category, subcategory]);

  return (
    <>
      <section className="bg-gradient-hero text-primary-foreground py-10 md:py-14">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <h1 className="text-3xl md:text-4xl font-extrabold">Browse Listings</h1>
          <p className="mt-2 text-white/75">
            {loading ? "Loading..." : `${filtered.length} businesses found`}
          </p>
          <div className="mt-6 rounded-2xl glass p-2 flex flex-col md:flex-row gap-2">
            <div className="flex items-center gap-2 px-3 py-2 flex-1">
              <Search className="h-4 w-4 text-muted-foreground" />
              <input
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Search businesses..."
                className="bg-transparent text-foreground placeholder:text-muted-foreground w-full text-sm focus:outline-none"
              />
            </div>
            <div className="flex items-center gap-2 px-3 py-2 md:border-l border-border md:w-44">
              <MapPin className="h-4 w-4 text-accent" />
              <select
                value={city}
                onChange={(e) => setCity(e.target.value)}
                className="bg-transparent text-foreground w-full text-sm focus:outline-none"
              >
                <option value="">All Cities</option>
                {availableCityOptions.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>
            <button
              onClick={() => setShowFilters((s) => !s)}
              className="md:hidden inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-accent px-4 py-2.5 text-sm font-semibold text-accent-foreground"
            >
              <SlidersHorizontal className="h-4 w-4" /> Filters
            </button>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 md:px-6 py-10">
        <div className="grid lg:grid-cols-[260px_1fr] gap-8">
          <aside className={`${showFilters ? "block" : "hidden"} lg:block space-y-6`}>
            <div className="rounded-2xl bg-card border border-border p-5">
              <h3 className="font-bold mb-3">Category</h3>
              <div className="space-y-1.5 max-h-72 overflow-y-auto">
                <button
                  onClick={() => {
                    setCategory("");
                    setSubcategory("");
                  }}
                  className={`w-full text-left rounded-lg px-3 py-1.5 text-sm ${!category ? "bg-accent/10 text-accent font-semibold" : "hover:bg-secondary"}`}
                >
                  All Categories
                </button>
                {categories.map((c) => {
                  const isActive =
                    category.toLowerCase() === c.slug.toLowerCase() ||
                    category.toLowerCase() === c.name.toLowerCase();

                  return (
                    <button
                      key={c.slug}
                      onClick={() => {
                        setCategory(c.slug);
                        setSubcategory("");
                      }}
                      className={`w-full text-left rounded-lg px-3 py-1.5 text-sm ${isActive ? "bg-accent/10 text-accent font-semibold" : "hover:bg-secondary"}`}
                    >
                      {c.displayName || getCategoryDisplayName(c.name)}
                    </button>
                  );
                })}
              </div>
            </div>

            {selectedCategory ? (
              <div className="rounded-2xl bg-card border border-border p-5">
                <h3 className="font-bold mb-3">Subcategory</h3>
                {subcategoriesLoading ? (
                  <p className="text-sm text-muted-foreground">Loading subcategories...</p>
                ) : subcategories.length === 0 ? (
                  <p className="text-sm text-muted-foreground">
                    No subcategories available for this category yet.
                  </p>
                ) : (
                  <div className="space-y-1.5 max-h-72 overflow-y-auto">
                    <button
                      onClick={() => setSubcategory("")}
                      className={`w-full text-left rounded-lg px-3 py-1.5 text-sm ${!subcategory ? "bg-accent/10 text-accent font-semibold" : "hover:bg-secondary"}`}
                    >
                      All Subcategories
                    </button>
                    {subcategories.map((item) => {
                      const isActive =
                        subcategory.toLowerCase() === item.slug.toLowerCase() ||
                        subcategory.toLowerCase() === item.name.toLowerCase();

                      return (
                        <button
                          key={`${item.id}-${item.slug}`}
                          onClick={() => setSubcategory(item.slug)}
                          className={`w-full text-left rounded-lg px-3 py-1.5 text-sm ${isActive ? "bg-accent/10 text-accent font-semibold" : "hover:bg-secondary"}`}
                        >
                          {item.name}
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            ) : null}
          </aside>

          <div>
            {loading ? (
              <div className="rounded-2xl bg-card border border-border p-12 text-center">
                <p className="text-lg font-semibold">Loading businesses...</p>
              </div>
            ) : filtered.length === 0 ? (
              <div className="rounded-2xl bg-card border border-border p-12 text-center">
                <p className="text-lg font-semibold">No results found</p>
                <p className="text-sm text-muted-foreground mt-2">
                  Try adjusting your filters or search terms.
                </p>
              </div>
            ) : (
              <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-5">
                {filtered.map((b, i) => (
                  <BusinessCard key={b.id} b={b} index={i} />
                ))}
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
