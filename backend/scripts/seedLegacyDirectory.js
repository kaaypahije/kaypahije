const path = require("path");

process.chdir(path.resolve(__dirname, ".."));

const { sequelize } = require("../src/models");
const { importFrontendDirectoryData } = require("../src/services/frontendDirectoryImport.service");

async function run() {
  try {
    await sequelize.authenticate();
    await sequelize.sync({ alter: false });

    const summary = await importFrontendDirectoryData();

    // eslint-disable-next-line no-console
    console.log("Frontend directory seed complete");
    // eslint-disable-next-line no-console
    console.log(
      JSON.stringify(
        {
          categories: {
            created: summary.categories.created.length,
            updated: summary.categories.updated.length,
            skipped: summary.categories.skipped.length,
          },
          subcategories: {
            created: summary.subcategories.created.length,
            updated: summary.subcategories.updated.length,
            skipped: summary.subcategories.skipped.length,
          },
          businesses: {
            created: summary.businesses.created.length,
            updated: summary.businesses.updated.length,
            skipped: summary.businesses.skipped.length,
          },
          totals: summary.totals,
        },
        null,
        2,
      ),
    );

    process.exit(0);
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error(error);
    process.exit(1);
  }
}

run();
