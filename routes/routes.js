import express from "express";
import URL from "../model/url.js";

import {
  handleRedirect,
  handleNewURL,
  handleAnalytics,
} from "../controller/urlController.js";

const router = express.Router();

router
  .get("/submit", (req, res) => {
    res.render("home");
  })
  .get("/", async (req, res) => {
    if (!req.user) return res.redirect("/login");
    const urls = await URL.find({ createdBy: req.user._id });
    const shortId = req.query.id;
    res.render("homepage", {
      urls,
      shortId,
    });
  })
  .get("/:shortId", handleRedirect)
  .get("/analytics/:shortId", handleAnalytics)
  .post("/", handleNewURL);

export default router;
