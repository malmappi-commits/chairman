import express from "express";

import uploadImage, {
  getImage,
  getSingleImage,
  updateImage,
  deleteImage,
} from "../controller/imageController.js";

import confirmAdmin, { authorizeAdmin } from "../middleware/authMiddleware.js";

import upload from "../middleware/galleryUploads.js";

const galleryRouter = express.Router();

// UPLOAD IMAGE
galleryRouter.post(
  "/uploadimage",
  confirmAdmin,
  authorizeAdmin,
  upload.array("images", 4),
  uploadImage,
);

// GET ALL IMAGES
galleryRouter.get("/getimage", getImage);

// GET SINGLE GALLERY ITEM
galleryRouter.get("/getimage/:id", getSingleImage);
// UPDATE IMAGE
galleryRouter.patch(
  "/updateimage/:id",
  confirmAdmin,
  authorizeAdmin,
  upload.array("images", 4),
  updateImage,
);

// DELETE IMAGE
galleryRouter.delete(
  "/deleteimage/:id",
  confirmAdmin,
  authorizeAdmin,
  deleteImage,
);

export default galleryRouter;
