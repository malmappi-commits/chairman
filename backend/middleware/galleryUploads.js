import multer from "multer";
import { CloudinaryStorage } from "multer-storage-cloudinary";
import cloudinary from "../configs/cloudinary.js";
const storage = new CloudinaryStorage({
  cloudinary: cloudinary,
  params: {
    folder: "chairman/gallery",
    allowed_formats: ["jpg", "png", "webp"],
  },
});
const upload = multer({
  storage: storage,
});

export default upload;
