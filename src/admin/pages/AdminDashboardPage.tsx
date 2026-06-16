import { useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
  Cell,
} from "recharts";
import {
  FolderTree,
  ImageUp,
  Layers,
  Building2,
  Sparkles,
  BadgeCheck,
  CircleCheckBig,
  Type,
  Save,
  Trash2,
  Plus,
} from "lucide-react";
import { SectionCard } from "@/admin/components/SectionCard";
import {
  fetchDashboardStats,
  fetchHeroSettings,
  fetchSiteContent,
  importFrontendDirectoryData,
  importFrontendContent,
  updateHeroSettings,
  updateSiteContent,
} from "@/services/api";
import { buildApiUrl } from "@/services/http";
import { mergeSiteContent } from "@/data/siteContent";
import type {
  AboutContentSettings,
  ContactContentSettings,
  DashboardStats,
  HeroSettings,
  HomeContentSettings,
  PostBusinessContentSettings,
  SiteContentSettings,
} from "@/types/directory";
import { useAuth } from "@/context/AuthContext";
import { toast } from "sonner";
import { listToTextareaValue, mergeHeroSettings } from "@/data/hero";

const cardConfig = [
  { key: "totalCategories", label: "Total Categories", icon: FolderTree },
  { key: "totalSubcategories", label: "Total Subcategories", icon: Layers },
  { key: "totalBusinesses", label: "Total Businesses", icon: Building2 },
  { key: "featuredBusinesses", label: "Featured Businesses", icon: Sparkles },
  { key: "verifiedBusinesses", label: "Verified Businesses", icon: BadgeCheck },
  { key: "activeListings", label: "Active Listings", icon: CircleCheckBig },
] as const;

const pieColors = ["#ff8f3f", "#1f2b52", "#6d7c9f"];

function formatDate(value: string) {
  return new Date(value).toLocaleString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

function resolveImage(path: string | null | undefined) {
  if (!path) {
    return "";
  }

  if (path.startsWith("http://") || path.startsWith("https://")) {
    return path;
  }

  return buildApiUrl(path);
}

type HeroContentForm = {
  heroPrimaryBadge: string;
  heroPrimaryHeadingTop: string;
  heroPrimaryHeadingBottom: string;
  heroPrimaryDescription: string;
  heroPrimaryPoints: string;
  heroInfoEyebrow: string;
  heroInfoTitle: string;
  heroInfoDescription: string;
  heroInfoHighlights: string;
};

type HeroContentField = keyof HeroContentForm;
type SiteContentState = Required<SiteContentSettings>;
type ContentSectionKey = "homeContent" | "aboutContent" | "contactContent" | "postBusinessContent";
type SavingSection = "hero" | ContentSectionKey | null;

const metricIconOptions = ["Users", "BadgeCheck", "TrendingUp", "Sparkles", "Star", "Circle"];
const featureIconOptions = [
  "BadgeCheck",
  "Zap",
  "Shield",
  "Heart",
  "Sparkles",
  "Target",
  "Users",
  "Award",
  "Circle",
];
const contactIconOptions = ["Phone", "Mail", "MapPin", "Circle"];

const heroInputClass =
  "mt-1.5 w-full rounded-xl border border-[#dfe6f4] bg-white px-3 py-2.5 text-sm text-[#1f2b52] outline-none transition focus:border-[#f28a32] focus:ring-2 focus:ring-[#f28a32]/15";
const heroTextareaClass = `${heroInputClass} min-h-24 resize-y leading-6`;

function createHeroContentForm(settings: HeroSettings | null | undefined): HeroContentForm {
  const { slides, infoCard } = mergeHeroSettings(settings);
  const [primary] = slides;

  return {
    heroPrimaryBadge: primary.badge,
    heroPrimaryHeadingTop: primary.headingTop,
    heroPrimaryHeadingBottom: primary.headingBottom,
    heroPrimaryDescription: primary.description,
    heroPrimaryPoints: listToTextareaValue(primary.points),
    heroInfoEyebrow: infoCard.eyebrow,
    heroInfoTitle: infoCard.title,
    heroInfoDescription: infoCard.description,
    heroInfoHighlights: listToTextareaValue(infoCard.highlights),
  };
}

function createSiteContentState(settings: SiteContentSettings | null | undefined): SiteContentState {
  return mergeSiteContent(settings);
}

export function AdminDashboardPage() {
  const { token } = useAuth();
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [heroSettings, setHeroSettings] = useState<HeroSettings | null>(null);
  const [siteContent, setSiteContent] = useState<SiteContentState>(() => createSiteContentState(null));
  const [heroContentForm, setHeroContentForm] = useState<HeroContentForm>(() =>
    createHeroContentForm(null),
  );
  const [savingSection, setSavingSection] = useState<SavingSection>(null);
  const [importingDirectoryData, setImportingDirectoryData] = useState(false);
  const [importingFrontendContent, setImportingFrontendContent] = useState(false);
  const [deletingBanner, setDeletingBanner] = useState<"primary" | "secondary" | null>(null);
  const [heroBannerPrimaryFile, setHeroBannerPrimaryFile] = useState<File | null>(null);
  const [heroBannerSecondaryFile, setHeroBannerSecondaryFile] = useState<File | null>(null);
  const primaryInputRef = useRef<HTMLInputElement | null>(null);
  const secondaryInputRef = useRef<HTMLInputElement | null>(null);

  const heroPrimaryPreview = useMemo(
    () => (heroBannerPrimaryFile ? URL.createObjectURL(heroBannerPrimaryFile) : ""),
    [heroBannerPrimaryFile],
  );
  const heroSecondaryPreview = useMemo(
    () => (heroBannerSecondaryFile ? URL.createObjectURL(heroBannerSecondaryFile) : ""),
    [heroBannerSecondaryFile],
  );

  useEffect(() => {
    return () => {
      if (heroPrimaryPreview) {
        URL.revokeObjectURL(heroPrimaryPreview);
      }
      if (heroSecondaryPreview) {
        URL.revokeObjectURL(heroSecondaryPreview);
      }
    };
  }, [heroPrimaryPreview, heroSecondaryPreview]);

  useEffect(() => {
    let active = true;

    async function load() {
      if (!token) {
        return;
      }

      try {
        setLoading(true);
        const response = await fetchDashboardStats(token);
        if (active) {
          setStats(response.data);
        }
      } catch (error) {
        if (active) {
          const message = error instanceof Error ? error.message : "Failed to load dashboard";
          toast.error(message);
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
  }, [token]);

  useEffect(() => {
    let active = true;

    async function loadHeroSettings() {
      try {
        const [heroResponse, siteContentResponse] = await Promise.all([
          fetchHeroSettings(),
          fetchSiteContent(),
        ]);

        if (active) {
          setHeroSettings(heroResponse.data);
          setHeroContentForm(createHeroContentForm(heroResponse.data));
          setSiteContent(createSiteContentState(siteContentResponse.data));
        }
      } catch (error) {
        if (active) {
          const message = error instanceof Error ? error.message : "Failed to load site content";
          toast.error(message);
        }
      }
    }

    loadHeroSettings();

    return () => {
      active = false;
    };
  }, []);

  const pieData = useMemo(() => {
    if (!stats) {
      return [];
    }

    return [
      { name: "Featured", value: stats.cards.featuredBusinesses },
      { name: "Verified", value: stats.cards.verifiedBusinesses },
      {
        name: "Others",
        value:
          stats.cards.totalBusinesses -
          Math.max(stats.cards.featuredBusinesses, stats.cards.verifiedBusinesses),
      },
    ];
  }, [stats]);

  const primaryBannerImage = heroPrimaryPreview || resolveImage(heroSettings?.heroBannerPrimary);
  const secondaryBannerImage =
    heroSecondaryPreview || resolveImage(heroSettings?.heroBannerSecondary);
  const { homeContent, aboutContent, contactContent, postBusinessContent } = siteContent;

  function updateHeroContentField(field: HeroContentField, value: string) {
    setHeroContentForm((current) => ({
      ...current,
      [field]: value,
    }));
  }

  async function handleHeroSettingsSave() {
    if (!token) {
      return;
    }

    const formData = new FormData();
    Object.entries(heroContentForm).forEach(([key, value]) => {
      formData.append(key, value);
    });

    if (heroBannerPrimaryFile) {
      formData.append("heroBannerPrimary", heroBannerPrimaryFile);
    }
    if (heroBannerSecondaryFile) {
      formData.append("heroBannerSecondary", heroBannerSecondaryFile);
    }

    try {
      setSavingSection("hero");
      const response = await updateHeroSettings(token, formData);
      setHeroSettings(response.data);
      setHeroContentForm(createHeroContentForm(response.data));
      setHeroBannerPrimaryFile(null);
      setHeroBannerSecondaryFile(null);
      if (primaryInputRef.current) {
        primaryInputRef.current.value = "";
      }
      if (secondaryInputRef.current) {
        secondaryInputRef.current.value = "";
      }
      toast.success("Hero section updated");
    } catch (error) {
      const message = error instanceof Error ? error.message : "Failed to update hero section";
      toast.error(message);
    } finally {
      setSavingSection(null);
    }
  }

  async function handleHeroBannerDelete(target: "primary" | "secondary") {
    if (!token) {
      return;
    }

    const formData = new FormData();
    formData.append(
      target === "primary" ? "removeHeroBannerPrimary" : "removeHeroBannerSecondary",
      "true",
    );

    try {
      setDeletingBanner(target);
      const response = await updateHeroSettings(token, formData);
      setHeroSettings(response.data);

      if (target === "primary") {
        setHeroBannerPrimaryFile(null);
        if (primaryInputRef.current) {
          primaryInputRef.current.value = "";
        }
      } else {
        setHeroBannerSecondaryFile(null);
        if (secondaryInputRef.current) {
          secondaryInputRef.current.value = "";
        }
      }

      toast.success(`Hero banner ${target === "primary" ? "1" : "2"} deleted`);
    } catch (error) {
      const message = error instanceof Error ? error.message : "Failed to delete hero banner";
      toast.error(message);
    } finally {
      setDeletingBanner(null);
    }
  }

  function updateSiteContentValue(
    sectionKey: ContentSectionKey,
    path: string[],
    value: string | number,
  ) {
    setSiteContent((current) => {
      const next = structuredClone(current);
      let target: Record<string, unknown> = next[sectionKey] as Record<string, unknown>;

      for (let index = 0; index < path.length - 1; index += 1) {
        target = target[path[index]] as Record<string, unknown>;
      }

      target[path[path.length - 1]] = value;
      return next;
    });
  }

  function addStringListItem(sectionKey: ContentSectionKey, listKey: string, placeholder = "") {
    setSiteContent((current) => {
      const next = structuredClone(current);
      const list = (next[sectionKey] as Record<string, unknown>)[listKey] as string[];
      list.push(placeholder);
      return next;
    });
  }

  function updateStringListItem(
    sectionKey: ContentSectionKey,
    listKey: string,
    index: number,
    value: string,
  ) {
    setSiteContent((current) => {
      const next = structuredClone(current);
      const list = (next[sectionKey] as Record<string, unknown>)[listKey] as string[];
      list[index] = value;
      return next;
    });
  }

  function removeStringListItem(sectionKey: ContentSectionKey, listKey: string, index: number) {
    setSiteContent((current) => {
      const next = structuredClone(current);
      const list = (next[sectionKey] as Record<string, unknown>)[listKey] as string[];
      list.splice(index, 1);
      return next;
    });
  }

  function addObjectListItem(
    sectionKey: ContentSectionKey,
    listKey: string,
    item: Record<string, unknown>,
  ) {
    setSiteContent((current) => {
      const next = structuredClone(current);
      const list = (next[sectionKey] as Record<string, unknown>)[listKey] as Array<Record<string, unknown>>;
      list.push(item);
      return next;
    });
  }

  function updateObjectListItem(
    sectionKey: ContentSectionKey,
    listKey: string,
    index: number,
    field: string,
    value: string | number,
  ) {
    setSiteContent((current) => {
      const next = structuredClone(current);
      const list = (next[sectionKey] as Record<string, unknown>)[listKey] as Array<Record<string, unknown>>;
      list[index][field] = value;
      return next;
    });
  }

  function removeObjectListItem(sectionKey: ContentSectionKey, listKey: string, index: number) {
    setSiteContent((current) => {
      const next = structuredClone(current);
      const list = (next[sectionKey] as Record<string, unknown>)[listKey] as Array<Record<string, unknown>>;
      list.splice(index, 1);
      return next;
    });
  }

  async function handleSaveContentSection(sectionKey: ContentSectionKey) {
    if (!token) {
      return;
    }

    try {
      setSavingSection(sectionKey);
      const payload =
        sectionKey === "homeContent"
          ? { homeContent: siteContent.homeContent }
          : sectionKey === "aboutContent"
            ? { aboutContent: siteContent.aboutContent }
            : sectionKey === "contactContent"
              ? { contactContent: siteContent.contactContent }
              : { postBusinessContent: siteContent.postBusinessContent };

      const response = await updateSiteContent(token, payload);
      setSiteContent(createSiteContentState(response.data));
      toast.success("Frontend content updated");
    } catch (error) {
      const message = error instanceof Error ? error.message : "Failed to update frontend content";
      toast.error(message);
    } finally {
      setSavingSection(null);
    }
  }

  async function handleImportFrontendContent() {
    if (!token) {
      return;
    }

    try {
      setImportingFrontendContent(true);
      const response = await importFrontendContent(token);
      setSiteContent(createSiteContentState(response.data.settings));
      toast.success(response.message);
    } catch (error) {
      const message =
        error instanceof Error ? error.message : "Failed to import frontend content";
      toast.error(message);
    } finally {
      setImportingFrontendContent(false);
    }
  }

  async function handleImportFrontendDirectoryData() {
    if (!token) {
      return;
    }

    try {
      setImportingDirectoryData(true);
      const importResponse = await importFrontendDirectoryData(token);
      const statsResponse = await fetchDashboardStats(token);

      setStats(statsResponse.data);
      toast.success(
        `${importResponse.message} (${importResponse.data.businesses.created.length} businesses created)`,
      );
    } catch (error) {
      const message =
        error instanceof Error ? error.message : "Failed to import frontend directory data";
      toast.error(message);
    } finally {
      setImportingDirectoryData(false);
    }
  }

  if (loading) {
    return (
      <div className="rounded-3xl border border-[#e8ebf5] bg-white p-6 text-sm text-[#6d7c9f] shadow-sm">
        Loading dashboard overview...
      </div>
    );
  }

  if (!stats) {
    return (
      <div className="rounded-3xl border border-[#e8ebf5] bg-white p-6 text-sm text-[#6d7c9f] shadow-sm">
        Unable to load dashboard data.
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {cardConfig.map((card) => (
          <div
            key={card.key}
            className="rounded-3xl border border-[#e8ebf5] bg-white p-5 shadow-sm transition hover:-translate-y-0.5"
          >
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium text-[#7684a7]">{card.label}</p>
              <span className="grid h-10 w-10 place-items-center rounded-2xl bg-[#fff1e7] text-[#e3721a]">
                <card.icon className="h-5 w-5" />
              </span>
            </div>
            <p className="mt-4 text-3xl font-extrabold text-[#1f2b52]">
              {(stats.cards[card.key] || 0).toLocaleString("en-IN")}
            </p>
          </div>
        ))}
      </div>

      <SectionCard
        title="Yashaswini Mart Controls"
        subtitle="Manage Yashaswini Mart categories and listings from admin"
      >
        <div className="flex flex-wrap gap-3">
          <Link
            to="/admin/categories?segment=yashaswini"
            className="inline-flex items-center rounded-xl border border-[#dfe6f4] bg-white px-4 py-2.5 text-sm font-semibold text-[#41527d]"
          >
            Manage Yashaswini Categories
          </Link>
          <Link
            to="/admin/businesses?segment=yashaswini"
            className="inline-flex items-center rounded-xl bg-gradient-to-r from-[#f28a32] to-[#ffb16a] px-4 py-2.5 text-sm font-semibold text-white"
          >
            Open Yashaswini Mart Management
          </Link>
          <Link
            to="/yashaswini-mart"
            className="inline-flex items-center rounded-xl border border-[#dfe6f4] bg-white px-4 py-2.5 text-sm font-semibold text-[#41527d]"
          >
            View Frontend Yashaswini Page
          </Link>
        </div>
      </SectionCard>

      <SectionCard
        title="Homepage Hero Section"
        subtitle="Update slide 1 text content and both homepage hero banners"
        action={
          <button
            type="button"
            onClick={handleHeroSettingsSave}
            disabled={savingSection === "hero"}
            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#f28a32] to-[#ffb16a] px-4 py-2.5 text-sm font-semibold text-white disabled:cursor-not-allowed disabled:opacity-70"
          >
            <Save className="h-4 w-4" />
            {savingSection === "hero" ? "Saving..." : "Save Hero Section"}
          </button>
        }
      >
        <div className="space-y-7">
          <div className="max-w-3xl space-y-4">
            <div className="flex items-center gap-2 text-sm font-semibold text-[#1f2b52]">
              <Type className="h-4 w-4 text-[#e3721a]" />
              Hero Slide 1 Text
            </div>
            <label className="block text-sm font-semibold text-[#425071]">
              Badge
              <input
                value={heroContentForm.heroPrimaryBadge}
                onChange={(event) => updateHeroContentField("heroPrimaryBadge", event.target.value)}
                className={heroInputClass}
              />
            </label>
            <label className="block text-sm font-semibold text-[#425071]">
              Heading line 1
              <input
                value={heroContentForm.heroPrimaryHeadingTop}
                onChange={(event) =>
                  updateHeroContentField("heroPrimaryHeadingTop", event.target.value)
                }
                className={heroInputClass}
              />
            </label>
            <label className="block text-sm font-semibold text-[#425071]">
              Heading line 2
              <input
                value={heroContentForm.heroPrimaryHeadingBottom}
                onChange={(event) =>
                  updateHeroContentField("heroPrimaryHeadingBottom", event.target.value)
                }
                className={heroInputClass}
              />
            </label>
            <label className="block text-sm font-semibold text-[#425071]">
              Description
              <textarea
                value={heroContentForm.heroPrimaryDescription}
                onChange={(event) =>
                  updateHeroContentField("heroPrimaryDescription", event.target.value)
                }
                className={heroTextareaClass}
              />
            </label>
            <label className="block text-sm font-semibold text-[#425071]">
              Points
              <textarea
                value={heroContentForm.heroPrimaryPoints}
                onChange={(event) => updateHeroContentField("heroPrimaryPoints", event.target.value)}
                className={heroTextareaClass}
              />
              <span className="mt-1.5 block text-xs font-medium text-[#7d89a8]">
                Add one point per line.
              </span>
            </label>
            <p className="rounded-2xl border border-[#edf0f7] bg-[#fafbfd] px-4 py-3 text-sm text-[#6f7da0]">
              Slide 2 is banner-only on the frontend, so its text fields are hidden here.
            </p>
          </div>

          <div className="border-t border-[#edf0f7] pt-6">
            <div className="flex items-center gap-2 text-sm font-semibold text-[#1f2b52]">
              <Type className="h-4 w-4 text-[#e3721a]" />
              Hero Info Panel
            </div>
            <div className="mt-4 grid gap-4 xl:grid-cols-2">
              <label className="block text-sm font-semibold text-[#425071]">
                Eyebrow
                <input
                  value={heroContentForm.heroInfoEyebrow}
                  onChange={(event) =>
                    updateHeroContentField("heroInfoEyebrow", event.target.value)
                  }
                  className={heroInputClass}
                />
              </label>
              <label className="block text-sm font-semibold text-[#425071]">
                Title
                <input
                  value={heroContentForm.heroInfoTitle}
                  onChange={(event) => updateHeroContentField("heroInfoTitle", event.target.value)}
                  className={heroInputClass}
                />
              </label>
              <label className="block text-sm font-semibold text-[#425071] xl:col-span-2">
                Description
                <textarea
                  value={heroContentForm.heroInfoDescription}
                  onChange={(event) =>
                    updateHeroContentField("heroInfoDescription", event.target.value)
                  }
                  className={heroTextareaClass}
                />
              </label>
              <label className="block text-sm font-semibold text-[#425071] xl:col-span-2">
                Highlights
                <textarea
                  value={heroContentForm.heroInfoHighlights}
                  onChange={(event) =>
                    updateHeroContentField("heroInfoHighlights", event.target.value)
                  }
                  className={heroTextareaClass}
                />
                <span className="mt-1.5 block text-xs font-medium text-[#7d89a8]">
                  Add one highlight per line.
                </span>
              </label>
            </div>
          </div>

          <div className="grid gap-5 border-t border-[#edf0f7] pt-6 lg:grid-cols-2">
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-sm font-semibold text-[#1f2b52]">
                <ImageUp className="h-4 w-4 text-[#e3721a]" />
                Hero Banner 1
              </div>
              <label className="block rounded-2xl border border-dashed border-[#d9e2f1] bg-[#fafbfd] p-4">
                <span className="mb-2 block text-sm font-medium text-[#425071]">
                  {primaryBannerImage ? "Replace image" : "Upload image"}
                </span>
                <input
                  ref={primaryInputRef}
                  type="file"
                  accept="image/*"
                  onChange={(event) => setHeroBannerPrimaryFile(event.target.files?.[0] || null)}
                  className="block w-full text-sm text-[#66738f] file:mr-4 file:rounded-xl file:border-0 file:bg-[#fff1e7] file:px-4 file:py-2 file:font-semibold file:text-[#e3721a]"
                />
                <p className="mt-2 text-xs text-[#7d89a8]">
                  Recommended: wide desktop banner image.
                </p>
              </label>
              <div className="overflow-hidden rounded-2xl border border-[#e8ebf5] bg-[#f7f9fc]">
                {primaryBannerImage ? (
                  <img
                    src={primaryBannerImage}
                    alt="Hero banner 1 preview"
                    className="h-48 w-full object-cover"
                  />
                ) : (
                  <div className="flex h-48 items-center justify-center text-sm text-[#7d89a8]">
                    No banner uploaded yet
                  </div>
                )}
              </div>
              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={() => handleHeroBannerDelete("primary")}
                  disabled={
                    !heroSettings?.heroBannerPrimary ||
                    deletingBanner === "primary" ||
                    savingSection === "hero"
                  }
                  className="inline-flex items-center gap-2 rounded-xl border border-[#f3d6d6] bg-white px-4 py-2 text-sm font-semibold text-[#c45050] disabled:cursor-not-allowed disabled:opacity-60"
                >
                  <Trash2 className="h-4 w-4" />
                  {deletingBanner === "primary" ? "Deleting..." : "Delete Banner"}
                </button>
              </div>
            </div>

            <div className="space-y-3">
              <div className="flex items-center gap-2 text-sm font-semibold text-[#1f2b52]">
                <ImageUp className="h-4 w-4 text-[#e3721a]" />
                Hero Banner 2 (Banner-Only Slide)
              </div>
              <label className="block rounded-2xl border border-dashed border-[#d9e2f1] bg-[#fafbfd] p-4">
                <span className="mb-2 block text-sm font-medium text-[#425071]">
                  {secondaryBannerImage ? "Replace image" : "Upload image"}
                </span>
                <input
                  ref={secondaryInputRef}
                  type="file"
                  accept="image/*"
                  onChange={(event) => setHeroBannerSecondaryFile(event.target.files?.[0] || null)}
                  className="block w-full text-sm text-[#66738f] file:mr-4 file:rounded-xl file:border-0 file:bg-[#fff1e7] file:px-4 file:py-2 file:font-semibold file:text-[#e3721a]"
                />
                <p className="mt-2 text-xs text-[#7d89a8]">Recommended: same ratio as banner 1.</p>
              </label>
              <div className="overflow-hidden rounded-2xl border border-[#e8ebf5] bg-[#f7f9fc]">
                {secondaryBannerImage ? (
                  <img
                    src={secondaryBannerImage}
                    alt="Hero banner 2 preview"
                    className="h-48 w-full object-cover"
                  />
                ) : (
                  <div className="flex h-48 items-center justify-center text-sm text-[#7d89a8]">
                    No banner uploaded yet
                  </div>
                )}
              </div>
              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={() => handleHeroBannerDelete("secondary")}
                  disabled={
                    !heroSettings?.heroBannerSecondary ||
                    deletingBanner === "secondary" ||
                    savingSection === "hero"
                  }
                  className="inline-flex items-center gap-2 rounded-xl border border-[#f3d6d6] bg-white px-4 py-2 text-sm font-semibold text-[#c45050] disabled:cursor-not-allowed disabled:opacity-60"
                >
                  <Trash2 className="h-4 w-4" />
                  {deletingBanner === "secondary" ? "Deleting..." : "Delete Banner"}
                </button>
              </div>
            </div>
          </div>
        </div>
      </SectionCard>

      <SectionCard
        title="Frontend Content Import"
        subtitle="Load the current homepage and page copy into the database-backed site settings"
        action={
          <button
            type="button"
            onClick={handleImportFrontendContent}
            disabled={importingFrontendContent}
            className="inline-flex items-center gap-2 rounded-xl border border-[#dfe6f4] bg-white px-4 py-2.5 text-sm font-semibold text-[#41527d] disabled:cursor-not-allowed disabled:opacity-60"
          >
            <Sparkles className="h-4 w-4" />
            {importingFrontendContent ? "Importing..." : "Import Frontend Content"}
          </button>
        }
      >
        <p className="text-sm text-[#6d7c9f]">
          Use this once to save the current public site copy into `site_settings`. After that,
          the sections below control what the frontend shows.
        </p>
      </SectionCard>

      <SectionCard
        title="Frontend Directory Import"
        subtitle="Create the built-in categories, subcategories, and listings inside the database"
        action={
          <button
            type="button"
            onClick={handleImportFrontendDirectoryData}
            disabled={importingDirectoryData}
            className="inline-flex items-center gap-2 rounded-xl border border-[#dfe6f4] bg-white px-4 py-2.5 text-sm font-semibold text-[#41527d] disabled:cursor-not-allowed disabled:opacity-60"
          >
            <FolderTree className="h-4 w-4" />
            {importingDirectoryData ? "Importing..." : "Import Directory Data"}
          </button>
        }
      >
        <div className="space-y-2 text-sm text-[#6d7c9f]">
          <p>
            Use this to sync all built-in frontend directory data into MySQL, including categories,
            subcategories, legacy listings, and Yashaswini Mart defaults.
          </p>
          <p>Safe to run multiple times. Existing rows are reused and only missing defaults are added.</p>
        </div>
      </SectionCard>

      <SectionCard
        title="Homepage Content"
        subtitle="Edit search chips, counters, trust cards, testimonials, and radio CTA"
        action={
          <button
            type="button"
            onClick={() => handleSaveContentSection("homeContent")}
            disabled={savingSection === "homeContent"}
            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#f28a32] to-[#ffb16a] px-4 py-2.5 text-sm font-semibold text-white disabled:cursor-not-allowed disabled:opacity-70"
          >
            <Save className="h-4 w-4" />
            {savingSection === "homeContent" ? "Saving..." : "Save Homepage Content"}
          </button>
        }
      >
        <div className="space-y-8">
          <div className="grid gap-4 md:grid-cols-2">
            <label className="block text-sm font-semibold text-[#425071]">
              Category Section Eyebrow
              <input
                value={homeContent.categorySection.eyebrow}
                onChange={(event) =>
                  updateSiteContentValue("homeContent", ["categorySection", "eyebrow"], event.target.value)
                }
                className={heroInputClass}
              />
            </label>
            <label className="block text-sm font-semibold text-[#425071]">
              Category Section Button
              <input
                value={homeContent.categorySection.buttonLabel}
                onChange={(event) =>
                  updateSiteContentValue("homeContent", ["categorySection", "buttonLabel"], event.target.value)
                }
                className={heroInputClass}
              />
            </label>
            <label className="block text-sm font-semibold text-[#425071] md:col-span-2">
              Category Section Title
              <input
                value={homeContent.categorySection.title}
                onChange={(event) =>
                  updateSiteContentValue("homeContent", ["categorySection", "title"], event.target.value)
                }
                className={heroInputClass}
              />
            </label>
            <label className="block text-sm font-semibold text-[#425071] md:col-span-2">
              Category Section Subtitle
              <textarea
                value={homeContent.categorySection.subtitle}
                onChange={(event) =>
                  updateSiteContentValue("homeContent", ["categorySection", "subtitle"], event.target.value)
                }
                className={heroTextareaClass}
              />
            </label>
          </div>

          <div className="rounded-2xl border border-[#edf0f7] p-5">
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="text-sm font-semibold text-[#1f2b52]">Trending Searches</p>
                <p className="text-xs text-[#7d89a8]">These chips appear below the homepage search bar.</p>
              </div>
              <button
                type="button"
                onClick={() => addStringListItem("homeContent", "trendingSearches")}
                className="inline-flex items-center gap-2 rounded-xl border border-[#dde4f2] px-3 py-2 text-sm font-semibold text-[#4f5f87]"
              >
                <Plus className="h-4 w-4" /> Add
              </button>
            </div>
            <div className="mt-4 space-y-3">
              {homeContent.trendingSearches.map((item, index) => (
                <div key={`search-${index}`} className="flex gap-3">
                  <input
                    value={item}
                    onChange={(event) =>
                      updateStringListItem("homeContent", "trendingSearches", index, event.target.value)
                    }
                    className={`${heroInputClass} mt-0`}
                  />
                  <button
                    type="button"
                    onClick={() => removeStringListItem("homeContent", "trendingSearches", index)}
                    className="mt-0 inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#f3d6d6] text-[#c45050]"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-[#edf0f7] p-5">
            <div className="flex items-center justify-between gap-3">
              <p className="text-sm font-semibold text-[#1f2b52]">Homepage Stats</p>
              <button
                type="button"
                onClick={() =>
                  addObjectListItem("homeContent", "stats", {
                    value: "",
                    label: "",
                    icon: "Users",
                  })
                }
                className="inline-flex items-center gap-2 rounded-xl border border-[#dde4f2] px-3 py-2 text-sm font-semibold text-[#4f5f87]"
              >
                <Plus className="h-4 w-4" /> Add Stat
              </button>
            </div>
            <div className="mt-4 space-y-4">
              {homeContent.stats.map((item, index) => (
                <div key={`stat-${index}`} className="grid gap-3 rounded-2xl border border-[#edf0f7] p-4 md:grid-cols-[1fr_1.4fr_1fr_auto]">
                  <input
                    value={item.value}
                    onChange={(event) =>
                      updateObjectListItem("homeContent", "stats", index, "value", event.target.value)
                    }
                    placeholder="Value"
                    className={`${heroInputClass} mt-0`}
                  />
                  <input
                    value={item.label}
                    onChange={(event) =>
                      updateObjectListItem("homeContent", "stats", index, "label", event.target.value)
                    }
                    placeholder="Label"
                    className={`${heroInputClass} mt-0`}
                  />
                  <select
                    value={item.icon}
                    onChange={(event) =>
                      updateObjectListItem("homeContent", "stats", index, "icon", event.target.value)
                    }
                    className={`${heroInputClass} mt-0 bg-white`}
                  >
                    {metricIconOptions.map((icon) => (
                      <option key={icon} value={icon}>
                        {icon}
                      </option>
                    ))}
                  </select>
                  <button
                    type="button"
                    onClick={() => removeObjectListItem("homeContent", "stats", index)}
                    className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#f3d6d6] text-[#c45050]"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-[#edf0f7] p-5">
            <div className="grid gap-4 md:grid-cols-2">
              <label className="block text-sm font-semibold text-[#425071]">
                Features Eyebrow
                <input
                  value={homeContent.featuresSection.eyebrow}
                  onChange={(event) =>
                    updateSiteContentValue("homeContent", ["featuresSection", "eyebrow"], event.target.value)
                  }
                  className={heroInputClass}
                />
              </label>
              <label className="block text-sm font-semibold text-[#425071]">
                Features Title
                <input
                  value={homeContent.featuresSection.title}
                  onChange={(event) =>
                    updateSiteContentValue("homeContent", ["featuresSection", "title"], event.target.value)
                  }
                  className={heroInputClass}
                />
              </label>
              <label className="block text-sm font-semibold text-[#425071] md:col-span-2">
                Features Subtitle
                <textarea
                  value={homeContent.featuresSection.subtitle}
                  onChange={(event) =>
                    updateSiteContentValue("homeContent", ["featuresSection", "subtitle"], event.target.value)
                  }
                  className={heroTextareaClass}
                />
              </label>
            </div>
            <div className="mt-5 flex items-center justify-between gap-3">
              <p className="text-sm font-semibold text-[#1f2b52]">Feature Cards</p>
              <button
                type="button"
                onClick={() =>
                  addObjectListItem("homeContent", "features", {
                    icon: "BadgeCheck",
                    title: "",
                    description: "",
                  })
                }
                className="inline-flex items-center gap-2 rounded-xl border border-[#dde4f2] px-3 py-2 text-sm font-semibold text-[#4f5f87]"
              >
                <Plus className="h-4 w-4" /> Add Feature
              </button>
            </div>
            <div className="mt-4 space-y-4">
              {homeContent.features.map((item, index) => (
                <div key={`feature-${index}`} className="rounded-2xl border border-[#edf0f7] p-4">
                  <div className="grid gap-3 md:grid-cols-[1fr_1.4fr_auto]">
                    <select
                      value={item.icon}
                      onChange={(event) =>
                        updateObjectListItem("homeContent", "features", index, "icon", event.target.value)
                      }
                      className={`${heroInputClass} mt-0 bg-white`}
                    >
                      {featureIconOptions.map((icon) => (
                        <option key={icon} value={icon}>
                          {icon}
                        </option>
                      ))}
                    </select>
                    <input
                      value={item.title}
                      onChange={(event) =>
                        updateObjectListItem("homeContent", "features", index, "title", event.target.value)
                      }
                      placeholder="Title"
                      className={`${heroInputClass} mt-0`}
                    />
                    <button
                      type="button"
                      onClick={() => removeObjectListItem("homeContent", "features", index)}
                      className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#f3d6d6] text-[#c45050]"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                  <textarea
                    value={item.description}
                    onChange={(event) =>
                      updateObjectListItem("homeContent", "features", index, "description", event.target.value)
                    }
                    placeholder="Description"
                    className={heroTextareaClass}
                  />
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-[#edf0f7] p-5">
            <div className="grid gap-4 md:grid-cols-2">
              <label className="block text-sm font-semibold text-[#425071]">
                Testimonials Eyebrow
                <input
                  value={homeContent.testimonialsSection.eyebrow}
                  onChange={(event) =>
                    updateSiteContentValue("homeContent", ["testimonialsSection", "eyebrow"], event.target.value)
                  }
                  className={heroInputClass}
                />
              </label>
              <label className="block text-sm font-semibold text-[#425071]">
                Testimonials Title
                <input
                  value={homeContent.testimonialsSection.title}
                  onChange={(event) =>
                    updateSiteContentValue("homeContent", ["testimonialsSection", "title"], event.target.value)
                  }
                  className={heroInputClass}
                />
              </label>
            </div>
            <div className="mt-5 flex items-center justify-between gap-3">
              <p className="text-sm font-semibold text-[#1f2b52]">Testimonials</p>
              <button
                type="button"
                onClick={() =>
                  addObjectListItem("homeContent", "testimonials", {
                    name: "",
                    role: "",
                    text: "",
                    rating: 5,
                  })
                }
                className="inline-flex items-center gap-2 rounded-xl border border-[#dde4f2] px-3 py-2 text-sm font-semibold text-[#4f5f87]"
              >
                <Plus className="h-4 w-4" /> Add Testimonial
              </button>
            </div>
            <div className="mt-4 space-y-4">
              {homeContent.testimonials.map((item, index) => (
                <div key={`testimonial-${index}`} className="rounded-2xl border border-[#edf0f7] p-4">
                  <div className="grid gap-3 md:grid-cols-[1fr_1fr_120px_auto]">
                    <input
                      value={item.name}
                      onChange={(event) =>
                        updateObjectListItem("homeContent", "testimonials", index, "name", event.target.value)
                      }
                      placeholder="Name"
                      className={`${heroInputClass} mt-0`}
                    />
                    <input
                      value={item.role}
                      onChange={(event) =>
                        updateObjectListItem("homeContent", "testimonials", index, "role", event.target.value)
                      }
                      placeholder="Role / City"
                      className={`${heroInputClass} mt-0`}
                    />
                    <input
                      type="number"
                      min={1}
                      max={5}
                      value={item.rating}
                      onChange={(event) =>
                        updateObjectListItem(
                          "homeContent",
                          "testimonials",
                          index,
                          "rating",
                          Number(event.target.value) || 5,
                        )
                      }
                      className={`${heroInputClass} mt-0`}
                    />
                    <button
                      type="button"
                      onClick={() => removeObjectListItem("homeContent", "testimonials", index)}
                      className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#f3d6d6] text-[#c45050]"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                  <textarea
                    value={item.text}
                    onChange={(event) =>
                      updateObjectListItem("homeContent", "testimonials", index, "text", event.target.value)
                    }
                    placeholder="Testimonial text"
                    className={heroTextareaClass}
                  />
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-[#edf0f7] p-5">
            <div className="grid gap-4 md:grid-cols-2">
              <label className="block text-sm font-semibold text-[#425071]">
                Radio Badge
                <input
                  value={homeContent.radioSection.badge}
                  onChange={(event) =>
                    updateSiteContentValue("homeContent", ["radioSection", "badge"], event.target.value)
                  }
                  className={heroInputClass}
                />
              </label>
              <label className="block text-sm font-semibold text-[#425071]">
                Radio Button Label
                <input
                  value={homeContent.radioSection.buttonLabel}
                  onChange={(event) =>
                    updateSiteContentValue("homeContent", ["radioSection", "buttonLabel"], event.target.value)
                  }
                  className={heroInputClass}
                />
              </label>
              <label className="block text-sm font-semibold text-[#425071] md:col-span-2">
                Radio Title
                <input
                  value={homeContent.radioSection.title}
                  onChange={(event) =>
                    updateSiteContentValue("homeContent", ["radioSection", "title"], event.target.value)
                  }
                  className={heroInputClass}
                />
              </label>
              <label className="block text-sm font-semibold text-[#425071] md:col-span-2">
                Radio Description
                <textarea
                  value={homeContent.radioSection.description}
                  onChange={(event) =>
                    updateSiteContentValue("homeContent", ["radioSection", "description"], event.target.value)
                  }
                  className={heroTextareaClass}
                />
              </label>
              <label className="block text-sm font-semibold text-[#425071] md:col-span-2">
                Radio Button URL
                <input
                  value={homeContent.radioSection.buttonUrl}
                  onChange={(event) =>
                    updateSiteContentValue("homeContent", ["radioSection", "buttonUrl"], event.target.value)
                  }
                  className={heroInputClass}
                />
              </label>
            </div>
          </div>
        </div>
      </SectionCard>

      <div className="grid gap-6 xl:grid-cols-2">
        <SectionCard
          title="About Page Content"
          subtitle="Edit the About page hero copy, cards, and CTA"
          action={
            <button
              type="button"
              onClick={() => handleSaveContentSection("aboutContent")}
              disabled={savingSection === "aboutContent"}
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#f28a32] to-[#ffb16a] px-4 py-2.5 text-sm font-semibold text-white disabled:cursor-not-allowed disabled:opacity-70"
            >
              <Save className="h-4 w-4" />
              {savingSection === "aboutContent" ? "Saving..." : "Save About Page"}
            </button>
          }
        >
          <div className="space-y-4">
            <label className="block text-sm font-semibold text-[#425071]">
              Badge
              <input
                value={aboutContent.badge}
                onChange={(event) =>
                  updateSiteContentValue("aboutContent", ["badge"], event.target.value)
                }
                className={heroInputClass}
              />
            </label>
            <label className="block text-sm font-semibold text-[#425071]">
              Title
              <input
                value={aboutContent.title}
                onChange={(event) =>
                  updateSiteContentValue("aboutContent", ["title"], event.target.value)
                }
                className={heroInputClass}
              />
            </label>
            <label className="block text-sm font-semibold text-[#425071]">
              Description
              <textarea
                value={aboutContent.description}
                onChange={(event) =>
                  updateSiteContentValue("aboutContent", ["description"], event.target.value)
                }
                className={heroTextareaClass}
              />
            </label>
            <div className="grid gap-4 md:grid-cols-2">
              <label className="block text-sm font-semibold text-[#425071]">
                CTA Label
                <input
                  value={aboutContent.cta.label}
                  onChange={(event) =>
                    updateSiteContentValue("aboutContent", ["cta", "label"], event.target.value)
                  }
                  className={heroInputClass}
                />
              </label>
              <label className="block text-sm font-semibold text-[#425071]">
                CTA Link
                <input
                  value={aboutContent.cta.href}
                  onChange={(event) =>
                    updateSiteContentValue("aboutContent", ["cta", "href"], event.target.value)
                  }
                  className={heroInputClass}
                />
              </label>
            </div>
            <div className="flex items-center justify-between gap-3">
              <p className="text-sm font-semibold text-[#1f2b52]">About Cards</p>
              <button
                type="button"
                onClick={() =>
                  addObjectListItem("aboutContent", "cards", {
                    icon: "Target",
                    title: "",
                    description: "",
                  })
                }
                className="inline-flex items-center gap-2 rounded-xl border border-[#dde4f2] px-3 py-2 text-sm font-semibold text-[#4f5f87]"
              >
                <Plus className="h-4 w-4" /> Add Card
              </button>
            </div>
            {aboutContent.cards.map((item, index) => (
              <div key={`about-card-${index}`} className="rounded-2xl border border-[#edf0f7] p-4">
                <div className="grid gap-3 md:grid-cols-[1fr_1.4fr_auto]">
                  <select
                    value={item.icon}
                    onChange={(event) =>
                      updateObjectListItem("aboutContent", "cards", index, "icon", event.target.value)
                    }
                    className={`${heroInputClass} mt-0 bg-white`}
                  >
                    {featureIconOptions.map((icon) => (
                      <option key={icon} value={icon}>
                        {icon}
                      </option>
                    ))}
                  </select>
                  <input
                    value={item.title}
                    onChange={(event) =>
                      updateObjectListItem("aboutContent", "cards", index, "title", event.target.value)
                    }
                    placeholder="Title"
                    className={`${heroInputClass} mt-0`}
                  />
                  <button
                    type="button"
                    onClick={() => removeObjectListItem("aboutContent", "cards", index)}
                    className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#f3d6d6] text-[#c45050]"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
                <textarea
                  value={item.description}
                  onChange={(event) =>
                    updateObjectListItem("aboutContent", "cards", index, "description", event.target.value)
                  }
                  placeholder="Description"
                  className={heroTextareaClass}
                />
              </div>
            ))}
          </div>
        </SectionCard>

        <SectionCard
          title="Contact Page Content"
          subtitle="Edit contact intro, contact cards, and category suggestions"
          action={
            <button
              type="button"
              onClick={() => handleSaveContentSection("contactContent")}
              disabled={savingSection === "contactContent"}
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#f28a32] to-[#ffb16a] px-4 py-2.5 text-sm font-semibold text-white disabled:cursor-not-allowed disabled:opacity-70"
            >
              <Save className="h-4 w-4" />
              {savingSection === "contactContent" ? "Saving..." : "Save Contact Page"}
            </button>
          }
        >
          <div className="space-y-4">
            <label className="block text-sm font-semibold text-[#425071]">
              Badge
              <input
                value={contactContent.badge}
                onChange={(event) =>
                  updateSiteContentValue("contactContent", ["badge"], event.target.value)
                }
                className={heroInputClass}
              />
            </label>
            <label className="block text-sm font-semibold text-[#425071]">
              Title
              <input
                value={contactContent.title}
                onChange={(event) =>
                  updateSiteContentValue("contactContent", ["title"], event.target.value)
                }
                className={heroInputClass}
              />
            </label>
            <label className="block text-sm font-semibold text-[#425071]">
              Description
              <textarea
                value={contactContent.description}
                onChange={(event) =>
                  updateSiteContentValue("contactContent", ["description"], event.target.value)
                }
                className={heroTextareaClass}
              />
            </label>
            <div className="flex items-center justify-between gap-3">
              <p className="text-sm font-semibold text-[#1f2b52]">Contact Info Cards</p>
              <button
                type="button"
                onClick={() =>
                  addObjectListItem("contactContent", "infoCards", {
                    icon: "Phone",
                    title: "",
                    description: "",
                  })
                }
                className="inline-flex items-center gap-2 rounded-xl border border-[#dde4f2] px-3 py-2 text-sm font-semibold text-[#4f5f87]"
              >
                <Plus className="h-4 w-4" /> Add Card
              </button>
            </div>
            {contactContent.infoCards.map((item, index) => (
              <div key={`contact-card-${index}`} className="rounded-2xl border border-[#edf0f7] p-4">
                <div className="grid gap-3 md:grid-cols-[1fr_1fr_auto]">
                  <select
                    value={item.icon}
                    onChange={(event) =>
                      updateObjectListItem("contactContent", "infoCards", index, "icon", event.target.value)
                    }
                    className={`${heroInputClass} mt-0 bg-white`}
                  >
                    {contactIconOptions.map((icon) => (
                      <option key={icon} value={icon}>
                        {icon}
                      </option>
                    ))}
                  </select>
                  <input
                    value={item.title}
                    onChange={(event) =>
                      updateObjectListItem("contactContent", "infoCards", index, "title", event.target.value)
                    }
                    placeholder="Title"
                    className={`${heroInputClass} mt-0`}
                  />
                  <button
                    type="button"
                    onClick={() => removeObjectListItem("contactContent", "infoCards", index)}
                    className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#f3d6d6] text-[#c45050]"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
                <textarea
                  value={item.description}
                  onChange={(event) =>
                    updateObjectListItem("contactContent", "infoCards", index, "description", event.target.value)
                  }
                  placeholder="Description"
                  className={heroTextareaClass}
                />
              </div>
            ))}
            <div className="flex items-center justify-between gap-3">
              <p className="text-sm font-semibold text-[#1f2b52]">Category Suggestions</p>
              <button
                type="button"
                onClick={() => addStringListItem("contactContent", "categorySuggestions")}
                className="inline-flex items-center gap-2 rounded-xl border border-[#dde4f2] px-3 py-2 text-sm font-semibold text-[#4f5f87]"
              >
                <Plus className="h-4 w-4" /> Add Category
              </button>
            </div>
            {contactContent.categorySuggestions.map((item, index) => (
              <div key={`contact-category-${index}`} className="flex gap-3">
                <input
                  value={item}
                  onChange={(event) =>
                    updateStringListItem("contactContent", "categorySuggestions", index, event.target.value)
                  }
                  className={`${heroInputClass} mt-0`}
                />
                <button
                  type="button"
                  onClick={() => removeStringListItem("contactContent", "categorySuggestions", index)}
                  className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#f3d6d6] text-[#c45050]"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>
        </SectionCard>
      </div>

      <SectionCard
        title="Post Business Page Content"
        subtitle="Edit the lead-generation page copy and checklist"
        action={
          <button
            type="button"
            onClick={() => handleSaveContentSection("postBusinessContent")}
            disabled={savingSection === "postBusinessContent"}
            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#f28a32] to-[#ffb16a] px-4 py-2.5 text-sm font-semibold text-white disabled:cursor-not-allowed disabled:opacity-70"
          >
            <Save className="h-4 w-4" />
            {savingSection === "postBusinessContent" ? "Saving..." : "Save Post Business Page"}
          </button>
        }
      >
        <div className="grid gap-4 md:grid-cols-2">
          <label className="block text-sm font-semibold text-[#425071]">
            Badge
            <input
              value={postBusinessContent.badge}
              onChange={(event) =>
                updateSiteContentValue("postBusinessContent", ["badge"], event.target.value)
              }
              className={heroInputClass}
            />
          </label>
          <label className="block text-sm font-semibold text-[#425071]">
            Form Title
            <input
              value={postBusinessContent.formTitle}
              onChange={(event) =>
                updateSiteContentValue("postBusinessContent", ["formTitle"], event.target.value)
              }
              className={heroInputClass}
            />
          </label>
          <label className="block text-sm font-semibold text-[#425071] md:col-span-2">
            Title
            <input
              value={postBusinessContent.title}
              onChange={(event) =>
                updateSiteContentValue("postBusinessContent", ["title"], event.target.value)
              }
              className={heroInputClass}
            />
          </label>
          <label className="block text-sm font-semibold text-[#425071] md:col-span-2">
            Description
            <textarea
              value={postBusinessContent.description}
              onChange={(event) =>
                updateSiteContentValue("postBusinessContent", ["description"], event.target.value)
              }
              className={heroTextareaClass}
            />
          </label>
          <label className="block text-sm font-semibold text-[#425071] md:col-span-2">
            Submit Button Label
            <input
              value={postBusinessContent.submitLabel}
              onChange={(event) =>
                updateSiteContentValue("postBusinessContent", ["submitLabel"], event.target.value)
              }
              className={heroInputClass}
            />
          </label>
        </div>
        <div className="mt-5 flex items-center justify-between gap-3">
          <p className="text-sm font-semibold text-[#1f2b52]">Benefits</p>
          <button
            type="button"
            onClick={() => addStringListItem("postBusinessContent", "benefits")}
            className="inline-flex items-center gap-2 rounded-xl border border-[#dde4f2] px-3 py-2 text-sm font-semibold text-[#4f5f87]"
          >
            <Plus className="h-4 w-4" /> Add Benefit
          </button>
        </div>
        <div className="mt-4 space-y-3">
          {postBusinessContent.benefits.map((item, index) => (
            <div key={`benefit-${index}`} className="flex gap-3">
              <input
                value={item}
                onChange={(event) =>
                  updateStringListItem("postBusinessContent", "benefits", index, event.target.value)
                }
                className={`${heroInputClass} mt-0`}
              />
              <button
                type="button"
                onClick={() => removeStringListItem("postBusinessContent", "benefits", index)}
                className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#f3d6d6] text-[#c45050]"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          ))}
        </div>
      </SectionCard>

      <div className="grid gap-6 xl:grid-cols-[1.35fr_0.65fr]">
        <SectionCard title="Business Growth" subtitle="Monthly listings added">
          <div className="h-80 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={stats.monthlyBusinesses}>
                <CartesianGrid strokeDasharray="3 3" stroke="#eef2fb" />
                <XAxis dataKey="label" stroke="#8795b6" fontSize={12} />
                <YAxis stroke="#8795b6" fontSize={12} allowDecimals={false} />
                <Tooltip
                  cursor={{ fill: "rgba(255, 177, 106, 0.15)" }}
                  formatter={(value: number) => [value, "Listings"]}
                />
                <Bar dataKey="count" fill="#f28a32" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </SectionCard>

        <SectionCard title="Listing Mix" subtitle="Featured and verified balance">
          <div className="h-80 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={pieData}
                  dataKey="value"
                  nameKey="name"
                  innerRadius={70}
                  outerRadius={105}
                  paddingAngle={3}
                >
                  {pieData.map((entry, index) => (
                    <Cell key={entry.name} fill={pieColors[index % pieColors.length]} />
                  ))}
                </Pie>
                <Tooltip formatter={(value: number) => [value, "Count"]} />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-3 flex flex-wrap gap-2">
            {pieData.map((entry, index) => (
              <span
                key={entry.name}
                className="inline-flex items-center gap-2 rounded-full bg-[#f7f8fc] px-3 py-1 text-xs font-semibold text-[#4d5a7d]"
              >
                <span
                  className="inline-block h-2.5 w-2.5 rounded-full"
                  style={{ backgroundColor: pieColors[index % pieColors.length] }}
                />
                {entry.name}: {entry.value}
              </span>
            ))}
          </div>
        </SectionCard>
      </div>

      <SectionCard title="Recent Businesses" subtitle="Latest listings added to directory">
        <div className="overflow-x-auto">
          <table className="min-w-full text-left text-sm">
            <thead>
              <tr className="border-b border-[#edf0f7] text-[#7b89ad]">
                <th className="px-3 py-3 font-semibold">Business</th>
                <th className="px-3 py-3 font-semibold">Category</th>
                <th className="px-3 py-3 font-semibold">Location</th>
                <th className="px-3 py-3 font-semibold">Status</th>
                <th className="px-3 py-3 font-semibold">Created</th>
              </tr>
            </thead>
            <tbody>
              {stats.recentBusinesses.map((business) => (
                <tr key={business.id} className="border-b border-[#f0f3fa] last:border-0">
                  <td className="px-3 py-3">
                    <p className="font-semibold text-[#22305a]">{business.businessName}</p>
                    <p className="text-xs text-[#7e8aac]">/{business.slug}</p>
                  </td>
                  <td className="px-3 py-3 text-[#4f5e83]">{business.category?.name || "-"}</td>
                  <td className="px-3 py-3 text-[#4f5e83]">
                    {[business.area, business.city].filter(Boolean).join(", ")}
                  </td>
                  <td className="px-3 py-3">
                    <span
                      className={`rounded-full px-2.5 py-1 text-xs font-semibold ${
                        business.status === "active"
                          ? "bg-emerald-100 text-emerald-700"
                          : "bg-rose-100 text-rose-700"
                      }`}
                    >
                      {business.status}
                    </span>
                  </td>
                  <td className="px-3 py-3 text-[#6f7da0]">{formatDate(business.createdAt)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </SectionCard>
    </div>
  );
}
