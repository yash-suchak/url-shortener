import express from "express";
import {
  handleUserSignup,
  handleUserLogin,
} from "../controller/userController.js";

const router = express.Router();

router.post("/login", handleUserLogin);
router.post("/", handleUserSignup);

export default router;
