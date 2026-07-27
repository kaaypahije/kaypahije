const express = require("express");
const { requireAuth } = require("../middleware/auth.middleware");
const { siteSettingUpload } = require("../middleware/upload.middleware");
const {
  getHeroSettings,
  updateHeroSettings,
  getSiteContent,
  updateSiteContent,
  importFrontendContent,
} = require("../controllers/siteSetting.controller");

const router = express.Router();

router.get("/hero", getHeroSettings);
router.put("/hero", requireAuth, siteSettingUpload, updateHeroSettings);
router.get("/content", getSiteContent);
router.put("/content", requireAuth, updateSiteContent);
router.post("/import-frontend-content", requireAuth, importFrontendContent);

module.exports = router;
