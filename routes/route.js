const express = require("express");
const router = express.Router();
const blogController = require("../controllers/controller");

router.get("/", blogController.getHomePage);

router.get("/blog/:slug", blogController.getArticlePage);

router.get("/services/:slug", blogController.getServicePage);

router.get("/work", blogController.getWorkPage);

router.get("/about", blogController.getAboutPage);

router.get("/contact", blogController.getContactPage);

module.exports = router;