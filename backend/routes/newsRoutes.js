import confirmAdmin from "../middleware/authMiddleware.js";
import { authorizeAdmin } from "../middleware/authMiddleware.js";
import { getSingleNews } from "../controller/newsController.js";
import { createNews } from "../controller/newsController.js";
import { getNews } from "../controller/newsController.js";
import upload from "../middleware/upload.js";
import express from "express";
const newsRouter = express.Router();
newsRouter.post(
  "/post",
  confirmAdmin,
  authorizeAdmin,
  upload.single("image"),
  createNews,
);
newsRouter.get("/get", getNews);
newsRouter.get("/:id", getSingleNews);
export default newsRouter;
