import express from "express";
import confirmAdmin, { authorizeAdmin } from "../middleware/authMiddleware.js";

import {
  createNews,
  getNews,
  getSingleNews,
  updateNews,
  deleteNews,
} from "../controller/newsController.js";

import upload from "../middleware/upload.js";

const newsRouter = express.Router();

// CREATE
newsRouter.post(
  "/post",
  confirmAdmin,
  authorizeAdmin,
  upload.single("image"),
  createNews,
);

// READ
newsRouter.get("/get", getNews);
newsRouter.get("/:id", getSingleNews);

// UPDATE
newsRouter.patch(
  "/update/:id",
  confirmAdmin,
  authorizeAdmin,
  upload.single("image"),
  updateNews,
);

// DELETE
newsRouter.delete("/delete/:id", confirmAdmin, authorizeAdmin, deleteNews);

export default newsRouter;
