import heroSecondaryBanner from "@/assets/banner-slide-2.jpg";
import type { HeroSettings } from "@/types/directory";

export interface HeroSlide {
  id: "primary" | "secondary";
  badge: string;
  headingTop: string;
  headingBottom: string;
  description: string;
  points: string[];
  rightLabel: string;
  rightValue: string;
  heroImage: string;
}

export interface HeroInfoCard {
  eyebrow: string;
  title: string;
  description: string;
  highlights: string[];
}

export const defaultHeroSlides: HeroSlide[] = [
  {
    id: "primary",
    badge: "India's Modern Business Directory",
    headingTop: "Tumhala kay pahije?",
    headingBottom: "We'll find it for you.",
    description:
      "Discover 1M+ verified local businesses across India. Restaurants, services, hospitals, hotels - all in one beautifully simple place.",
    points: ["100% Verified", "Top Locations", "Affordable Options", "24/7 Support"],
    rightLabel: "Trusted Across India",
    rightValue: "1M+ Listings",
    heroImage:
      "https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=960&q=62",
  },
  {
    id: "secondary",
    badge: "Find Local. Choose Smart.",
    headingTop: "Trusted businesses are just one search away.",
    headingBottom: "",
    description:
      "Explore verified restaurants, hospitals, hotels, shops, and services near you - faster, easier, and all in one place.",
    points: ["Fast Search", "Rated Businesses", "Instant Contact", "Easy Compare"],
    rightLabel: "Search Smarter",
    rightValue: "500+ Cities",
    heroImage: heroSecondaryBanner,
  },
];

export const defaultHeroInfoCard: HeroInfoCard = {
  eyebrow: "Built For Parbhani",
  title: "10+ Everyday Categories",
  description:
    "From hospitals and restaurants to AC repair, education, beauty, and Yashaswini Mart, Kay Pahije helps people find useful local services faster.",
  highlights: [
    "Hospitals, clinics and emergency care",
    "Restaurants, hotels and family stays",
    "Home services, coaching and daily needs",
  ],
};

function textOrDefault(value: string | null | undefined, fallback: string) {
  const normalized = value?.trim();
  return normalized || fallback;
}

export function listTextToArray(value: string | null | undefined, fallback: string[]) {
  const items = value
    ?.split(/\r?\n/)
    .map((item) => item.trim())
    .filter(Boolean);

  return items?.length ? items : fallback;
}

export function listToTextareaValue(items: string[]) {
  return items.join("\n");
}

export function mergeHeroSettings(settings: HeroSettings | null | undefined) {
  const [primaryDefault, secondaryDefault] = defaultHeroSlides;

  return {
    slides: [
      {
        ...primaryDefault,
        badge: textOrDefault(settings?.heroPrimaryBadge, primaryDefault.badge),
        headingTop: textOrDefault(settings?.heroPrimaryHeadingTop, primaryDefault.headingTop),
        headingBottom: textOrDefault(
          settings?.heroPrimaryHeadingBottom,
          primaryDefault.headingBottom,
        ),
        description: textOrDefault(settings?.heroPrimaryDescription, primaryDefault.description),
        points: listTextToArray(settings?.heroPrimaryPoints, primaryDefault.points),
        heroImage: settings?.heroBannerPrimary || primaryDefault.heroImage,
      },
      {
        ...secondaryDefault,
        badge: textOrDefault(settings?.heroSecondaryBadge, secondaryDefault.badge),
        headingTop: textOrDefault(settings?.heroSecondaryHeadingTop, secondaryDefault.headingTop),
        headingBottom: textOrDefault(
          settings?.heroSecondaryHeadingBottom,
          secondaryDefault.headingBottom,
        ),
        description: textOrDefault(
          settings?.heroSecondaryDescription,
          secondaryDefault.description,
        ),
        points: listTextToArray(settings?.heroSecondaryPoints, secondaryDefault.points),
        heroImage: settings?.heroBannerSecondary || secondaryDefault.heroImage,
      },
    ],
    infoCard: {
      eyebrow: textOrDefault(settings?.heroInfoEyebrow, defaultHeroInfoCard.eyebrow),
      title: textOrDefault(settings?.heroInfoTitle, defaultHeroInfoCard.title),
      description: textOrDefault(settings?.heroInfoDescription, defaultHeroInfoCard.description),
      highlights: listTextToArray(settings?.heroInfoHighlights, defaultHeroInfoCard.highlights),
    },
  };
}
