import express from "express";
import {
  getAllAppointments,
  getUserAppointments,
  createAppointment,
  updateAppointmentStatus,
  getAppointmentById,
} from "../controllers/appointmentController.js";
import { protect, adminOnly } from "../middleware/authMiddleware.js";

const router = express.Router();

// Admin routes
router.get("/admin/all", protect, adminOnly, getAllAppointments);
router.put("/:id/status", protect, adminOnly, updateAppointmentStatus);

// User routes
router.get("/my-appointments", protect, getUserAppointments);
router.post("/", protect, createAppointment);
router.get("/:id", protect, getAppointmentById);

export default router;
