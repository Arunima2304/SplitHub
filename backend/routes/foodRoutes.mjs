import express from "express";
import { protect } from "../middleware/authMiddleware.mjs";
import { createFoodGroup, addItem, joinGroup, getGroupDetails } from "../controllers/foodController.mjs";

const router = express.Router();

router.post("/create", protect, createFoodGroup);
router.post("/addItem/:id", protect, addItem);
router.post("/join/:id", protect, joinGroup);
router.get("/:id", protect, getGroupDetails);

export default router;
