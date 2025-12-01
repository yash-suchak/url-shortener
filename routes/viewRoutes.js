import express from "express";

const router = express.Router();

//Signup
router.route("/signup").get((req, res) => {
  return res.render("signup");
});

//Login
router.route("/login").get((req, res) => {
  return res.render("login");
});

export default router;
