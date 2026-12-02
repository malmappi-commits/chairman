import Gallery from "../models/gallery.js";
async function uploadImage(req, res) {
  try {
    const info = req.body;
    if (!req.file) {
      return res.status(400).json({ message: "Image is required" });
    }
    const mainInfo = { ...info, image: req.file.path };
    const uploadInfo = await Gallery.create(mainInfo);
    res.status(201).json({ uploadInfo });
  } catch (error) {
    console.error("Gallery upload error:", error);
    return res.status(500).json({ message: error.message });
  }
}
export default uploadImage;
export async function getImage(req, res) {
  try {
    const imageInfo = await Gallery.find().sort({ createdAt: -1 });
    return res.status(200).json({ imageInfo });
  } catch (error) {
    return res.status(400).json({ message: "could not get post" });
  }
}
