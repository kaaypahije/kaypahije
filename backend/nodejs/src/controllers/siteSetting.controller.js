const asyncHandler = require("../utils/asyncHandler");
const { SiteSetting } = require("../models");
const { removeLocalFile, toPublicFilePath } = require("../utils/file");
const { defaultSiteContent } = require("../data/siteContentDefaults");

function parseBoolean(value) {
  if (value === undefined || value === null || value === "") {
    return false;
  }

  if (typeof value === "boolean") {
    return value;
  }

  return String(value).toLowerCase() === "true";
}

const heroTextFields = [
  "heroPrimaryBadge",
  "heroPrimaryHeadingTop",
  "heroPrimaryHeadingBottom",
  "heroPrimaryDescription",
  "heroPrimaryPoints",
  "heroSecondaryBadge",
  "heroSecondaryHeadingTop",
  "heroSecondaryHeadingBottom",
  "heroSecondaryDescription",
  "heroSecondaryPoints",
  "heroInfoEyebrow",
  "heroInfoTitle",
  "heroInfoDescription",
  "heroInfoHighlights",
];

function cleanText(value) {
  if (value === undefined || value === null) {
    return null;
  }

  const normalized = String(value).trim();
  return normalized || null;
}

function normalizeText(value, fallback = "") {
  if (value === undefined || value === null) {
    return fallback;
  }

  const normalized = String(value).trim();
  return normalized || fallback;
}

function normalizeNumber(value, fallback = 0) {
  const numericValue = Number(value);
  return Number.isFinite(numericValue) && numericValue > 0 ? numericValue : fallback;
}

function parseMaybeJson(value) {
  if (typeof value !== "string") {
    return value;
  }

  const normalized = value.trim();
  if (!normalized) {
    return null;
  }

  try {
    return JSON.parse(normalized);
  } catch {
    return value;
  }
}

function normalizeStringArray(value, fallback = []) {
  const parsed = parseMaybeJson(value);
  if (!Array.isArray(parsed)) {
    return fallback;
  }

  return parsed.map((item) => normalizeText(item)).filter(Boolean);
}

function normalizeCityOptions(value, fallback = ["Parbhani"]) {
  const parsed = parseMaybeJson(value);
  if (!Array.isArray(parsed)) {
    return fallback;
  }

  const normalized = [];
  const seen = new Set();

  for (const item of parsed) {
    const label = normalizeText(item);
    if (!label) {
      continue;
    }

    const cleaned = label
      .replace(/\s+/g, " ")
      .split(" ")
      .map((word) => (word ? `${word.charAt(0).toUpperCase()}${word.slice(1).toLowerCase()}` : word))
      .join(" ");

    const key = cleaned.toLowerCase();
    if (key === "all cities" || seen.has(key)) {
      continue;
    }

    seen.add(key);
    normalized.push(cleaned);
  }

  return normalized.length > 0 ? normalized : fallback;
}

function normalizeMetricArray(value, fallback = []) {
  const parsed = parseMaybeJson(value);
  if (!Array.isArray(parsed)) {
    return fallback;
  }

  return parsed
    .map((item) => ({
      value: normalizeText(item?.value),
      label: normalizeText(item?.label),
      icon: normalizeText(item?.icon, "Circle"),
    }))
    .filter((item) => item.value && item.label);
}

function normalizeFeatureArray(value, fallback = []) {
  const parsed = parseMaybeJson(value);
  if (!Array.isArray(parsed)) {
    return fallback;
  }

  return parsed
    .map((item) => ({
      icon: normalizeText(item?.icon, "Circle"),
      title: normalizeText(item?.title),
      description: normalizeText(item?.description),
    }))
    .filter((item) => item.title && item.description);
}

function normalizeTestimonialArray(value, fallback = []) {
  const parsed = parseMaybeJson(value);
  if (!Array.isArray(parsed)) {
    return fallback;
  }

  return parsed
    .map((item) => ({
      name: normalizeText(item?.name),
      role: normalizeText(item?.role),
      text: normalizeText(item?.text),
      rating: normalizeNumber(item?.rating, 5),
    }))
    .filter((item) => item.name && item.text);
}

function normalizeHomeContent(value, fallback = defaultSiteContent.homeContent) {
  const parsed = parseMaybeJson(value);
  const source = parsed && typeof parsed === "object" ? parsed : {};
  const cityFallback =
    Array.isArray(fallback.cityOptions) && fallback.cityOptions.length > 0
      ? fallback.cityOptions
      : defaultSiteContent.homeContent.cityOptions;

  return {
    cityOptions: normalizeCityOptions(source.cityOptions, cityFallback),
    trendingSearches: normalizeStringArray(source.trendingSearches, fallback.trendingSearches),
    stats: normalizeMetricArray(source.stats, fallback.stats),
    features: normalizeFeatureArray(source.features, fallback.features),
    testimonials: normalizeTestimonialArray(source.testimonials, fallback.testimonials),
    categorySection: {
      eyebrow: normalizeText(source.categorySection?.eyebrow, fallback.categorySection.eyebrow),
      title: normalizeText(source.categorySection?.title, fallback.categorySection.title),
      subtitle: normalizeText(source.categorySection?.subtitle, fallback.categorySection.subtitle),
      buttonLabel: normalizeText(
        source.categorySection?.buttonLabel,
        fallback.categorySection.buttonLabel,
      ),
    },
    yashaswiniSection: {
      title: normalizeText(source.yashaswiniSection?.title, fallback.yashaswiniSection.title),
      buttonLabel: normalizeText(
        source.yashaswiniSection?.buttonLabel,
        fallback.yashaswiniSection.buttonLabel,
      ),
    },
    trendingSection: {
      eyebrow: normalizeText(source.trendingSection?.eyebrow, fallback.trendingSection.eyebrow),
      title: normalizeText(source.trendingSection?.title, fallback.trendingSection.title),
      subtitle: normalizeText(source.trendingSection?.subtitle, fallback.trendingSection.subtitle),
      buttonLabel: normalizeText(
        source.trendingSection?.buttonLabel,
        fallback.trendingSection.buttonLabel,
      ),
    },
    featuresSection: {
      eyebrow: normalizeText(source.featuresSection?.eyebrow, fallback.featuresSection.eyebrow),
      title: normalizeText(source.featuresSection?.title, fallback.featuresSection.title),
      subtitle: normalizeText(source.featuresSection?.subtitle, fallback.featuresSection.subtitle),
    },
    testimonialsSection: {
      eyebrow: normalizeText(
        source.testimonialsSection?.eyebrow,
        fallback.testimonialsSection.eyebrow,
      ),
      title: normalizeText(source.testimonialsSection?.title, fallback.testimonialsSection.title),
    },
    radioSection: {
      badge: normalizeText(source.radioSection?.badge, fallback.radioSection.badge),
      title: normalizeText(source.radioSection?.title, fallback.radioSection.title),
      description: normalizeText(
        source.radioSection?.description,
        fallback.radioSection.description,
      ),
      buttonLabel: normalizeText(
        source.radioSection?.buttonLabel,
        fallback.radioSection.buttonLabel,
      ),
      buttonUrl: normalizeText(source.radioSection?.buttonUrl, fallback.radioSection.buttonUrl),
    },
  };
}

function normalizeAboutContent(value, fallback = defaultSiteContent.aboutContent) {
  const parsed = parseMaybeJson(value);
  const source = parsed && typeof parsed === "object" ? parsed : {};

  return {
    badge: normalizeText(source.badge, fallback.badge),
    title: normalizeText(source.title, fallback.title),
    description: normalizeText(source.description, fallback.description),
    cards: normalizeFeatureArray(source.cards, fallback.cards),
    cta: {
      label: normalizeText(source.cta?.label, fallback.cta.label),
      href: normalizeText(source.cta?.href, fallback.cta.href),
    },
  };
}

function normalizeContactContent(value, fallback = defaultSiteContent.contactContent) {
  const parsed = parseMaybeJson(value);
  const source = parsed && typeof parsed === "object" ? parsed : {};

  return {
    badge: normalizeText(source.badge, fallback.badge),
    title: normalizeText(source.title, fallback.title),
    description: normalizeText(source.description, fallback.description),
    infoCards: normalizeFeatureArray(source.infoCards, fallback.infoCards),
    categorySuggestions: normalizeStringArray(
      source.categorySuggestions,
      fallback.categorySuggestions,
    ),
  };
}

function normalizePostBusinessContent(value, fallback = defaultSiteContent.postBusinessContent) {
  const parsed = parseMaybeJson(value);
  const source = parsed && typeof parsed === "object" ? parsed : {};

  return {
    badge: normalizeText(source.badge, fallback.badge),
    title: normalizeText(source.title, fallback.title),
    description: normalizeText(source.description, fallback.description),
    benefits: normalizeStringArray(source.benefits, fallback.benefits),
    formTitle: normalizeText(source.formTitle, fallback.formTitle),
    submitLabel: normalizeText(source.submitLabel, fallback.submitLabel),
  };
}

function applyHeroTextFields(settings, body) {
  heroTextFields.forEach((field) => {
    if (Object.prototype.hasOwnProperty.call(body, field)) {
      settings[field] = cleanText(body[field]);
    }
  });
}

function heroSettingsPayload(settings) {
  return {
    heroBannerPrimary: settings.heroBannerPrimary,
    heroBannerSecondary: settings.heroBannerSecondary,
    heroPrimaryBadge: settings.heroPrimaryBadge,
    heroPrimaryHeadingTop: settings.heroPrimaryHeadingTop,
    heroPrimaryHeadingBottom: settings.heroPrimaryHeadingBottom,
    heroPrimaryDescription: settings.heroPrimaryDescription,
    heroPrimaryPoints: settings.heroPrimaryPoints,
    heroSecondaryBadge: settings.heroSecondaryBadge,
    heroSecondaryHeadingTop: settings.heroSecondaryHeadingTop,
    heroSecondaryHeadingBottom: settings.heroSecondaryHeadingBottom,
    heroSecondaryDescription: settings.heroSecondaryDescription,
    heroSecondaryPoints: settings.heroSecondaryPoints,
    heroInfoEyebrow: settings.heroInfoEyebrow,
    heroInfoTitle: settings.heroInfoTitle,
    heroInfoDescription: settings.heroInfoDescription,
    heroInfoHighlights: settings.heroInfoHighlights,
  };
}

function siteContentPayload(settings) {
  return {
    homeContent: normalizeHomeContent(settings.homeContent),
    aboutContent: normalizeAboutContent(settings.aboutContent),
    contactContent: normalizeContactContent(settings.contactContent),
    postBusinessContent: normalizePostBusinessContent(settings.postBusinessContent),
  };
}

async function getSingletonSetting() {
  const existing = await SiteSetting.findOne({
    order: [["id", "ASC"]],
  });

  if (existing) {
    return existing;
  }

  return SiteSetting.create({});
}

const getHeroSettings = asyncHandler(async (_req, res) => {
  const settings = await getSingletonSetting();

  res.status(200).json({
    success: true,
    data: heroSettingsPayload(settings),
  });
});

const updateHeroSettings = asyncHandler(async (req, res) => {
  const settings = await getSingletonSetting();
  const removePrimaryBanner = parseBoolean(req.body.removeHeroBannerPrimary);
  const removeSecondaryBanner = parseBoolean(req.body.removeHeroBannerSecondary);

  const primaryBannerPath = req.files?.heroBannerPrimary?.[0]
    ? toPublicFilePath(req.files.heroBannerPrimary[0].path)
    : null;
  const secondaryBannerPath = req.files?.heroBannerSecondary?.[0]
    ? toPublicFilePath(req.files.heroBannerSecondary[0].path)
    : null;

  if (primaryBannerPath) {
    if (settings.heroBannerPrimary && settings.heroBannerPrimary !== primaryBannerPath) {
      removeLocalFile(settings.heroBannerPrimary);
    }
    settings.heroBannerPrimary = primaryBannerPath;
  } else if (removePrimaryBanner && settings.heroBannerPrimary) {
    removeLocalFile(settings.heroBannerPrimary);
    settings.heroBannerPrimary = null;
  }

  if (secondaryBannerPath) {
    if (settings.heroBannerSecondary && settings.heroBannerSecondary !== secondaryBannerPath) {
      removeLocalFile(settings.heroBannerSecondary);
    }
    settings.heroBannerSecondary = secondaryBannerPath;
  } else if (removeSecondaryBanner && settings.heroBannerSecondary) {
    removeLocalFile(settings.heroBannerSecondary);
    settings.heroBannerSecondary = null;
  }

  applyHeroTextFields(settings, req.body);

  await settings.save();

  res.status(200).json({
    success: true,
    message: "Hero section updated successfully",
    data: heroSettingsPayload(settings),
  });
});

const getSiteContent = asyncHandler(async (_req, res) => {
  const settings = await getSingletonSetting();

  res.status(200).json({
    success: true,
    data: siteContentPayload(settings),
  });
});

const updateSiteContent = asyncHandler(async (req, res) => {
  const settings = await getSingletonSetting();
  const body = req.body || {};

  if (Object.prototype.hasOwnProperty.call(body, "homeContent")) {
    settings.homeContent = normalizeHomeContent(body.homeContent, settings.homeContent || undefined);
  }

  if (Object.prototype.hasOwnProperty.call(body, "aboutContent")) {
    settings.aboutContent = normalizeAboutContent(
      body.aboutContent,
      settings.aboutContent || undefined,
    );
  }

  if (Object.prototype.hasOwnProperty.call(body, "contactContent")) {
    settings.contactContent = normalizeContactContent(
      body.contactContent,
      settings.contactContent || undefined,
    );
  }

  if (Object.prototype.hasOwnProperty.call(body, "postBusinessContent")) {
    settings.postBusinessContent = normalizePostBusinessContent(
      body.postBusinessContent,
      settings.postBusinessContent || undefined,
    );
  }

  await settings.save();

  res.status(200).json({
    success: true,
    message: "Frontend content updated successfully",
    data: siteContentPayload(settings),
  });
});

const importFrontendContent = asyncHandler(async (_req, res) => {
  const settings = await getSingletonSetting();
  const imported = [];
  const skipped = [];

  if (!settings.homeContent) {
    settings.homeContent = defaultSiteContent.homeContent;
    imported.push("homeContent");
  } else {
    skipped.push("homeContent");
  }

  if (!settings.aboutContent) {
    settings.aboutContent = defaultSiteContent.aboutContent;
    imported.push("aboutContent");
  } else {
    skipped.push("aboutContent");
  }

  if (!settings.contactContent) {
    settings.contactContent = defaultSiteContent.contactContent;
    imported.push("contactContent");
  } else {
    skipped.push("contactContent");
  }

  if (!settings.postBusinessContent) {
    settings.postBusinessContent = defaultSiteContent.postBusinessContent;
    imported.push("postBusinessContent");
  } else {
    skipped.push("postBusinessContent");
  }

  await settings.save();

  res.status(200).json({
    success: true,
    message: imported.length > 0 ? "Frontend content imported successfully" : "Frontend content already exists in the database",
    data: {
      imported,
      skipped,
      settings: siteContentPayload(settings),
    },
  });
});

module.exports = {
  getHeroSettings,
  updateHeroSettings,
  getSiteContent,
  updateSiteContent,
  importFrontendContent,
};
