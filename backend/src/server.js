const fs = require("fs");
const path = require("path");
const mysql = require("mysql2/promise");
const { DataTypes } = require("sequelize");

process.chdir(path.resolve(__dirname, ".."));

const env = require("./config/env");
const app = require("./app");
const { sequelize } = require("./models");

function ensureUploadFolders() {
  ["categories", "subcategories", "businesses", "site"].forEach((folder) => {
    fs.mkdirSync(path.resolve(env.uploadsDir, folder), { recursive: true });
  });
}

async function ensureBusinessMartColumns() {
  const queryInterface = sequelize.getQueryInterface();
  const table = await queryInterface.describeTable("businesses");

  if (!table.price) {
    await queryInterface.addColumn("businesses", "price", {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: true,
    });
  }

  if (!table.price_label) {
    await queryInterface.addColumn("businesses", "price_label", {
      type: DataTypes.STRING(120),
      allowNull: true,
    });
  }

  if (!table.product_code) {
    await queryInterface.addColumn("businesses", "product_code", {
      type: DataTypes.STRING(80),
      allowNull: true,
    });
  }

  if (!table.trending) {
    await queryInterface.addColumn("businesses", "trending", {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: false,
    });
  }
}

async function ensureSiteSettingColumns() {
  const queryInterface = sequelize.getQueryInterface();
  const table = await queryInterface.describeTable("site_settings");
  const columns = {
    hero_primary_badge: {
      type: DataTypes.STRING(160),
      allowNull: true,
    },
    hero_primary_heading_top: {
      type: DataTypes.STRING(255),
      allowNull: true,
    },
    hero_primary_heading_bottom: {
      type: DataTypes.STRING(255),
      allowNull: true,
    },
    hero_primary_description: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    hero_primary_points: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    hero_secondary_badge: {
      type: DataTypes.STRING(160),
      allowNull: true,
    },
    hero_secondary_heading_top: {
      type: DataTypes.STRING(255),
      allowNull: true,
    },
    hero_secondary_heading_bottom: {
      type: DataTypes.STRING(255),
      allowNull: true,
    },
    hero_secondary_description: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    hero_secondary_points: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    hero_info_eyebrow: {
      type: DataTypes.STRING(160),
      allowNull: true,
    },
    hero_info_title: {
      type: DataTypes.STRING(255),
      allowNull: true,
    },
    hero_info_description: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    hero_info_highlights: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    home_content: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    about_content: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    contact_content: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    post_business_content: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
  };

  for (const [column, definition] of Object.entries(columns)) {
    if (!table[column]) {
      await queryInterface.addColumn("site_settings", column, definition);
    }
  }
}

async function ensureDatabaseExists() {
  const connection = await mysql.createConnection({
    host: env.db.host,
    port: env.db.port,
    user: env.db.user,
    password: env.db.password,
  });

  await connection.query(
    `CREATE DATABASE IF NOT EXISTS \`${env.db.name}\` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;`,
  );
  await connection.end();
}

async function bootstrap() {
  try {
    ensureUploadFolders();
    const shouldBootstrapDatabase =
      env.nodeEnv !== "production" || process.env.BOOTSTRAP_DB_ON_START === "true";

    if (shouldBootstrapDatabase) {
      await ensureDatabaseExists();
      await sequelize.authenticate();
      console.log("Database connection verified");
      await sequelize.sync({ alter: false });
    } else {
      await sequelize.authenticate();
      console.log("Database connection verified");
      console.log("Skipping database bootstrap in production mode");
    }

    // These schema checks are additive-only. On shared hosting, a missing DB
    // permission should not stop the API from serving health/auth routes.
    try {
      await ensureBusinessMartColumns();
      await ensureSiteSettingColumns();
    } catch (schemaError) {
      console.warn("Skipped additive schema checks:", schemaError.message);
    }

    app.listen(env.port, () => {
      console.log(`Backend running on http://localhost:${env.port}`);
    });
  } catch (error) {
    console.error("Failed to start backend:", error.message);
    process.exit(1);
  }
}

bootstrap();
