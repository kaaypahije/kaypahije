const { Op } = require("sequelize");
const { sequelize, Category, Subcategory, Business } = require("../models");
const {
  directoryCategorySeeds,
  directoryBusinessSeeds,
} = require("../data/frontendDirectoryDefaults");

function normalizeText(value) {
  return String(value || "").trim().toLowerCase();
}

function parseBoolean(value, fallback = false) {
  if (value === undefined || value === null || value === "") {
    return fallback;
  }

  if (typeof value === "boolean") {
    return value;
  }

  return String(value).toLowerCase() === "true";
}

function parseServices(value) {
  if (!value) {
    return [];
  }

  if (Array.isArray(value)) {
    return value.map((item) => String(item).trim()).filter(Boolean);
  }

  return String(value)
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);
}

function areaFromAddress(address, fallbackArea = null) {
  if (fallbackArea) {
    return fallbackArea;
  }

  const firstSegment = String(address || "")
    .split(",")[0]
    .trim();
  return firstSegment || null;
}

function pincodeFromAddress(address) {
  const match = String(address || "").match(/\b\d{6}\b/);
  return match ? match[0] : null;
}

async function findCategoryForSeed(seed, transaction) {
  const normalizedName = normalizeText(seed.name);

  const byName = await Category.findOne({
    where: {
      name: {
        [Op.like]: seed.name,
      },
    },
    transaction,
  });

  if (byName && normalizeText(byName.name) === normalizedName) {
    return byName;
  }

  return Category.findOne({
    where: { slug: seed.slug },
    transaction,
  });
}

async function ensureCategory(seed, transaction, summary) {
  const existing = await findCategoryForSeed(seed, transaction);

  if (!existing) {
    const created = await Category.create(
      {
        name: seed.name,
        slug: seed.slug,
        description: seed.description || `${seed.name} listings`,
        featured: false,
        yashaswini: Boolean(seed.yashaswini),
        status: "active",
      },
      { transaction },
    );

    summary.categories.created.push(seed.name);
    return created;
  }

  let changed = false;

  if (existing.name !== seed.name) {
    existing.name = seed.name;
    changed = true;
  }

  if (existing.slug !== seed.slug) {
    const slugOwner = await Category.findOne({
      where: { slug: seed.slug },
      transaction,
    });

    if (!slugOwner || Number(slugOwner.id) === Number(existing.id)) {
      existing.slug = seed.slug;
      changed = true;
    }
  }

  if (!existing.description && seed.description) {
    existing.description = seed.description;
    changed = true;
  }

  if (Boolean(seed.yashaswini) && !existing.yashaswini) {
    existing.yashaswini = true;
    changed = true;
  }

  if (existing.status !== "active") {
    existing.status = "active";
    changed = true;
  }

  if (changed) {
    await existing.save({ transaction });
    summary.categories.updated.push(seed.name);
  } else {
    summary.categories.skipped.push(seed.name);
  }

  return existing;
}

function buildSubcategorySlug(categorySlug, subcategorySlug) {
  return `${categorySlug}-${subcategorySlug}`.replace(/-+/g, "-");
}

async function ensureSubcategory(category, seed, transaction, summary) {
  const existing = await Subcategory.findOne({
    where: {
      categoryId: category.id,
      name: seed.name,
    },
    transaction,
  });

  const desiredSlug = buildSubcategorySlug(category.slug, seed.slug);

  if (!existing) {
    const created = await Subcategory.create(
      {
        categoryId: category.id,
        name: seed.name,
        slug: desiredSlug,
        description: seed.description || `${seed.name} under ${category.name}`,
        status: "active",
      },
      { transaction },
    );

    summary.subcategories.created.push(`${category.name} > ${seed.name}`);
    return created;
  }

  let changed = false;

  if (!existing.description && seed.description) {
    existing.description = seed.description;
    changed = true;
  }

  if (existing.status !== "active") {
    existing.status = "active";
    changed = true;
  }

  if (changed) {
    await existing.save({ transaction });
    summary.subcategories.updated.push(`${category.name} > ${seed.name}`);
  } else {
    summary.subcategories.skipped.push(`${category.name} > ${seed.name}`);
  }

  return existing;
}

function buildBusinessPayload(seed, categoryId, subcategoryId) {
  const mapLink =
    seed.mapLink ||
    `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
      `${seed.businessName}, ${seed.address}`,
    )}`;

  return {
    categoryId,
    subcategoryId,
    businessName: seed.businessName,
    slug: seed.slug,
    price: seed.price ?? null,
    priceLabel: seed.priceLabel || null,
    productCode: seed.productCode || null,
    logo: seed.logo || null,
    banner: seed.banner || seed.logo || null,
    mobile: seed.mobile,
    whatsapp: seed.whatsapp || null,
    email: seed.email || null,
    website: seed.website || null,
    address: seed.address,
    area: areaFromAddress(seed.address, seed.area || null),
    city: seed.city,
    state: seed.state,
    pincode: seed.pincode || pincodeFromAddress(seed.address),
    mapLink,
    description: seed.description || null,
    services: parseServices(seed.services),
    openingTime: seed.openingTime || "09:00",
    closingTime: seed.closingTime || "21:00",
    featured: parseBoolean(seed.featured, false),
    trending: parseBoolean(seed.trending, false),
    verified: parseBoolean(seed.verified, false),
    status: seed.status || "active",
    seoTitle: seed.seoTitle || seed.businessName,
    seoDescription: seed.seoDescription || seed.description || null,
  };
}

async function ensureBusiness(seed, category, subcategory, transaction, summary) {
  const existing = await Business.findOne({
    where: { slug: seed.slug },
    transaction,
  });

  if (!existing) {
    await Business.create(buildBusinessPayload(seed, category.id, subcategory.id), { transaction });
    summary.businesses.created.push(seed.slug);
    return;
  }

  let changed = false;
  const defaults = buildBusinessPayload(seed, existing.categoryId, existing.subcategoryId);

  if (!existing.price && defaults.price !== null) {
    existing.price = defaults.price;
    changed = true;
  }

  if (!existing.priceLabel && defaults.priceLabel) {
    existing.priceLabel = defaults.priceLabel;
    changed = true;
  }

  if (!existing.productCode && defaults.productCode) {
    existing.productCode = defaults.productCode;
    changed = true;
  }

  if (!existing.logo && defaults.logo) {
    existing.logo = defaults.logo;
    changed = true;
  }

  if (!existing.banner && defaults.banner) {
    existing.banner = defaults.banner;
    changed = true;
  }

  if (!existing.whatsapp && defaults.whatsapp) {
    existing.whatsapp = defaults.whatsapp;
    changed = true;
  }

  if (!existing.email && defaults.email) {
    existing.email = defaults.email;
    changed = true;
  }

  if (!existing.website && defaults.website) {
    existing.website = defaults.website;
    changed = true;
  }

  if (!existing.area && defaults.area) {
    existing.area = defaults.area;
    changed = true;
  }

  if (!existing.pincode && defaults.pincode) {
    existing.pincode = defaults.pincode;
    changed = true;
  }

  if (!existing.mapLink && defaults.mapLink) {
    existing.mapLink = defaults.mapLink;
    changed = true;
  }

  if (!existing.description && defaults.description) {
    existing.description = defaults.description;
    changed = true;
  }

  if ((!existing.services || existing.services.length === 0) && defaults.services.length > 0) {
    existing.services = defaults.services;
    changed = true;
  }

  if (!existing.openingTime && defaults.openingTime) {
    existing.openingTime = defaults.openingTime;
    changed = true;
  }

  if (!existing.closingTime && defaults.closingTime) {
    existing.closingTime = defaults.closingTime;
    changed = true;
  }

  if (!existing.featured && defaults.featured) {
    existing.featured = true;
    changed = true;
  }

  if (!existing.verified && defaults.verified) {
    existing.verified = true;
    changed = true;
  }

  if (!existing.seoTitle && defaults.seoTitle) {
    existing.seoTitle = defaults.seoTitle;
    changed = true;
  }

  if (!existing.seoDescription && defaults.seoDescription) {
    existing.seoDescription = defaults.seoDescription;
    changed = true;
  }

  if (changed) {
    await existing.save({ transaction });
    summary.businesses.updated.push(seed.slug);
  } else {
    summary.businesses.skipped.push(seed.slug);
  }
}

async function importFrontendDirectoryData() {
  const transaction = await sequelize.transaction();

  try {
    const summary = {
      categories: {
        created: [],
        updated: [],
        skipped: [],
      },
      subcategories: {
        created: [],
        updated: [],
        skipped: [],
      },
      businesses: {
        created: [],
        updated: [],
        skipped: [],
      },
      totals: {
        categories: 0,
        subcategories: 0,
        businesses: 0,
      },
    };

    const categoriesByName = new Map();
    const subcategoriesByKey = new Map();

    for (const categorySeed of directoryCategorySeeds) {
      // eslint-disable-next-line no-await-in-loop
      const category = await ensureCategory(categorySeed, transaction, summary);
      categoriesByName.set(categorySeed.name, category);

      for (const subcategorySeed of categorySeed.subcategories) {
        // eslint-disable-next-line no-await-in-loop
        const subcategory = await ensureSubcategory(category, subcategorySeed, transaction, summary);
        subcategoriesByKey.set(`${category.id}:${normalizeText(subcategorySeed.name)}`, subcategory);
      }
    }

    for (const businessSeed of directoryBusinessSeeds) {
      // eslint-disable-next-line no-await-in-loop
      const category =
        categoriesByName.get(businessSeed.categoryName) ||
        (await ensureCategory(
          {
            name: businessSeed.categoryName,
            slug: normalizeText(businessSeed.categoryName).replace(/[^a-z0-9]+/g, "-"),
            description: `${businessSeed.categoryName} listings`,
            yashaswini: Boolean(businessSeed.yashaswini),
            subcategories: [{ name: "General", slug: "general" }],
          },
          transaction,
          summary,
        ));

      const subcategoryKey = `${category.id}:${normalizeText(businessSeed.subcategoryName || "General")}`;

      let subcategory = subcategoriesByKey.get(subcategoryKey);
      if (!subcategory) {
        // eslint-disable-next-line no-await-in-loop
        subcategory = await ensureSubcategory(
          category,
          {
            name: businessSeed.subcategoryName || "General",
            slug: normalizeText(businessSeed.subcategoryName || "General").replace(
              /[^a-z0-9]+/g,
              "-",
            ),
            description: `${businessSeed.subcategoryName || "General"} under ${category.name}`,
          },
          transaction,
          summary,
        );
        subcategoriesByKey.set(subcategoryKey, subcategory);
      }

      // eslint-disable-next-line no-await-in-loop
      await ensureBusiness(businessSeed, category, subcategory, transaction, summary);
    }

    summary.totals.categories = await Category.count({ transaction });
    summary.totals.subcategories = await Subcategory.count({ transaction });
    summary.totals.businesses = await Business.count({ transaction });

    await transaction.commit();
    return summary;
  } catch (error) {
    await transaction.rollback();
    throw error;
  }
}

module.exports = {
  importFrontendDirectoryData,
};
