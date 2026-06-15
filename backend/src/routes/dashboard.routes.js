const express = require("express");
const { requireAuth } = require("../middleware/auth.middleware");
const {
  getDashboardStats,
  importFrontendDirectory,
} = require("../controllers/dashboard.controller");

const router = express.Router();

router.get("/stats", requireAuth, getDashboardStats);
router.post("/import-frontend-directory", requireAuth, importFrontendDirectory);

module.exports = router;
