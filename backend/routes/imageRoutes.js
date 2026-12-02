import express from "express";
import uploadImage from "../controller/imageController.js";
import confirmAdmin from "../middleware/authMiddleware.js";
import { authorizeAdmin } from "../middleware/authMiddleware.js";
import upload from "../middleware/galleryUploads.js";
import { getImage } from "../controller/imageController.js";
const galleryRouter = express.Router();
galleryRouter.post(
  "/uploadimage",
  confirmAdmin,
  authorizeAdmin,
  upload.single("image"),
  uploadImage,
);
galleryRouter.get("/getimage", getImage);
export default galleryRouter;
