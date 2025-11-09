import express from "express";
import {
  getBeds,
  getBedById,
  addBed,
  updateBed,
  toggleBedStatus,
} from "../controllers/bedController.js";
import { protect, adminOnly } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/", getBeds);
router.get("/:id", getBedById);
router.post("/", protect, adminOnly, addBed);
router.put("/:id", protect, adminOnly, updateBed);
router.put("/:id/toggle", protect, adminOnly, toggleBedStatus);

export default router;
