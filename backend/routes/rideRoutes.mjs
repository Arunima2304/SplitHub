import express from "express";
import { protect } from "../middleware/authMiddleware.mjs";
import { createRide, getRide } from "../controllers/rideController.mjs";

const router = express.Router();

router.post("/create", protect, createRide);
router.get("/:id", protect, getRide);

export default router;
