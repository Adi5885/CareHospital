import express from "express";
import { getDashboardStats } from "../controllers/statsController.js";

const router = express.Router();

// Public route - anyone can view stats
router.get("/dashboard", getDashboardStats);

export default router;
