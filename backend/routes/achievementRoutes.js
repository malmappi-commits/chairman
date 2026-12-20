import express from "express";

import {
  createAchievement,
  getAchievements,
  getSingleAchievement,
  updateAchievement,
  deleteAchievement,
} from "../controller/achievementController.js";

import confirmAdmin from "../middleware/authMiddleware.js";
import { authorizeAdmin } from "../middleware/authMiddleware.js";
import upload from "../middleware/achievementUploads.js";

const achievementRouter = express.Router();

// Public routes
achievementRouter.get("/get", getAchievements);
achievementRouter.get("/:id", getSingleAchievement);

// Admin routes
achievementRouter.post(
  "/create",
  confirmAdmin,
  authorizeAdmin,
  upload.array("images", 4),
  createAchievement,
);

achievementRouter.patch(
  "/update/:id",
  confirmAdmin,
  authorizeAdmin,
  upload.array("images", 4),
  updateAchievement,
);

achievementRouter.delete(
  "/delete/:id",
  confirmAdmin,
  authorizeAdmin,
  deleteAchievement,
);

export default achievementRouter;
