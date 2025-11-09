import express from "express";
import {
  getDoctors,
  getDoctorById,
  addDoctor,
  updateDoctorAvailability,
} from "../controllers/doctorController.js";
import { protect, adminOnly } from "../middleware/authMiddleware.js";

const router = express.Router();

// Public routes
router.get("/", getDoctors);
router.get("/:id", getDoctorById);

// Admin routes
router.post("/", protect, adminOnly, addDoctor);
router.put("/:id/availability", protect, adminOnly, updateDoctorAvailability);

export default router;
