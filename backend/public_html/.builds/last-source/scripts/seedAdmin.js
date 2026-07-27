const bcrypt = require("bcryptjs");
const path = require("path");

process.chdir(path.resolve(__dirname, ".."));

const { sequelize, User } = require("../src/models");

async function run() {
  try {
    await sequelize.authenticate();
    await sequelize.sync({ alter: false });

    const email = "kaaypahije@gmail.com";
    const password = "Kaypahije@123##";
    const passwordHash = await bcrypt.hash(password, 10);
    const existing = await User.findOne({ where: { email } });
    const adminPayload = {
      name: "Admin",
      email,
      password: passwordHash,
      role: "admin",
      status: "active",
    };

    if (existing) {
      await existing.update(adminPayload);

      // eslint-disable-next-line no-console
      console.log("Admin password updated successfully");
    } else {
      await User.create(adminPayload);

      // eslint-disable-next-line no-console
      console.log("Admin created successfully");
    }

    // eslint-disable-next-line no-console
    console.log("Email: kaaypahije@gmail.com");
    // eslint-disable-next-line no-console
    console.log(`Password: ${password}`);

    process.exit(0);
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error(error);
    process.exit(1);
  }
}

run();
