const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");

function jsonTextField(attribute, field) {
  return {
    field,
    type: DataTypes.TEXT,
    allowNull: true,
    get() {
      const raw = this.getDataValue(attribute);
      if (!raw) {
        return null;
      }

      try {
        return JSON.parse(raw);
      } catch {
        return null;
      }
    },
    set(value) {
      if (value === undefined || value === null || value === "") {
        this.setDataValue(attribute, null);
        return;
      }

      this.setDataValue(attribute, JSON.stringify(value));
    },
  };
}

const SiteSetting = sequelize.define(
  "SiteSetting",
  {
    id: {
      type: DataTypes.INTEGER.UNSIGNED,
      autoIncrement: true,
      primaryKey: true,
    },
    heroBannerPrimary: {
      field: "hero_banner_primary",
      type: DataTypes.STRING(255),
      allowNull: true,
    },
    heroBannerSecondary: {
      field: "hero_banner_secondary",
      type: DataTypes.STRING(255),
      allowNull: true,
    },
    heroPrimaryBadge: {
      field: "hero_primary_badge",
      type: DataTypes.STRING(160),
      allowNull: true,
    },
    heroPrimaryHeadingTop: {
      field: "hero_primary_heading_top",
      type: DataTypes.STRING(255),
      allowNull: true,
    },
    heroPrimaryHeadingBottom: {
      field: "hero_primary_heading_bottom",
      type: DataTypes.STRING(255),
      allowNull: true,
    },
    heroPrimaryDescription: {
      field: "hero_primary_description",
      type: DataTypes.TEXT,
      allowNull: true,
    },
    heroPrimaryPoints: {
      field: "hero_primary_points",
      type: DataTypes.TEXT,
      allowNull: true,
    },
    heroSecondaryBadge: {
      field: "hero_secondary_badge",
      type: DataTypes.STRING(160),
      allowNull: true,
    },
    heroSecondaryHeadingTop: {
      field: "hero_secondary_heading_top",
      type: DataTypes.STRING(255),
      allowNull: true,
    },
    heroSecondaryHeadingBottom: {
      field: "hero_secondary_heading_bottom",
      type: DataTypes.STRING(255),
      allowNull: true,
    },
    heroSecondaryDescription: {
      field: "hero_secondary_description",
      type: DataTypes.TEXT,
      allowNull: true,
    },
    heroSecondaryPoints: {
      field: "hero_secondary_points",
      type: DataTypes.TEXT,
      allowNull: true,
    },
    heroInfoEyebrow: {
      field: "hero_info_eyebrow",
      type: DataTypes.STRING(160),
      allowNull: true,
    },
    heroInfoTitle: {
      field: "hero_info_title",
      type: DataTypes.STRING(255),
      allowNull: true,
    },
    heroInfoDescription: {
      field: "hero_info_description",
      type: DataTypes.TEXT,
      allowNull: true,
    },
    heroInfoHighlights: {
      field: "hero_info_highlights",
      type: DataTypes.TEXT,
      allowNull: true,
    },
    homeContent: jsonTextField("homeContent", "home_content"),
    aboutContent: jsonTextField("aboutContent", "about_content"),
    contactContent: jsonTextField("contactContent", "contact_content"),
    postBusinessContent: jsonTextField("postBusinessContent", "post_business_content"),
  },
  {
    tableName: "site_settings",
  },
);

module.exports = SiteSetting;
