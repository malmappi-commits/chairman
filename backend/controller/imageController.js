import cloudinary from "../configs/cloudinary.js";
import Gallery from "../models/gallery.js";
function getCloudinaryPublicId(imageUrl) {
  const pathname = new URL(imageUrl).pathname;
  const uploadPath = "/upload/";
  const uploadIndex = pathname.indexOf(uploadPath);

  if (uploadIndex === -1) {
    throw new Error("Invalid Cloudinary image URL");
  }

  let publicId = pathname.slice(uploadIndex + uploadPath.length);

  // Remove Cloudinary version number, if present
  publicId = publicId.replace(/^v\d+\//, "");

  // Remove the file extension
  return publicId.replace(/\.[^/.]+$/, "");
}
async function uploadImage(req, res) {
  try {
    const info = req.body;
    if (!req.files || req.files.length < 1 || req.files.length > 4) {
      return res
        .status(400)
        .json({ message: "Between 1 and 4 images are required" });
    }
    const mainInfo = { ...info, image: req.files.map((file) => file.path) };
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

export async function updateImage(req, res) {
  try {
    const existingImage = await Gallery.findById(req.params.id);

    if (!existingImage) {
      return res.status(404).json({ message: "Image not found" });
    }

    const updates = { ...req.body };

    if (req.files && req.files.length > 0) {
      updates.image = req.files.map((file) => file.path);
    }

    const updatedImage = await Gallery.findByIdAndUpdate(
      req.params.id,
      updates,
      { returnDocument: "after", runValidators: true },
    );

    // Delete the previous Cloudinary image if a replacement was uploaded
    if (req.files && req.files.length > 0 && existingImage.image) {
      for (const oldImageUrl of existingImage.image) {
        try {
          const oldPublicId = getCloudinaryPublicId(oldImageUrl);
          if (oldPublicId) {
            await cloudinary.uploader.destroy(oldPublicId);
          }
        } catch (cloudinaryError) {
          console.error("Old image cleanup error:", cloudinaryError);
        }
      }
    }

    return res.status(200).json({
      message: "Image updated successfully",
      updatedImage,
    });
  } catch (error) {
    console.error("Gallery update error:", error);
    return res.status(500).json({ message: error.message });
  }
}

export async function deleteImage(req, res) {
  try {
    const image = await Gallery.findById(req.params.id);

    if (!image) {
      return res.status(404).json({ message: "Image not found" });
    }

    // Delete the actual image from Cloudinary
    for (const imageUrl of image.image) {
      try {
        const publicId = getCloudinaryPublicId(imageUrl);
        if (publicId) {
          await cloudinary.uploader.destroy(publicId);
        }
      } catch (cloudinaryError) {
        console.error("Cloudinary deletion error:", cloudinaryError);
      }
    }

    // Delete its MongoDB record
    await Gallery.findByIdAndDelete(req.params.id);

    return res.status(200).json({
      message: "Photograph deleted successfully",
    });
  } catch (error) {
    console.error("Gallery delete error:", error);
    return res.status(500).json({ message: error.message });
  }
}

export async function getSingleImage(req, res) {
  try {
    const imageInfo = await Gallery.findById(req.params.id);

    if (!imageInfo) {
      return res.status(404).json({
        message: "Gallery item not found",
      });
    }

    return res.status(200).json({ imageInfo });
  } catch (error) {
    console.error("Get single gallery item error:", error);

    return res.status(500).json({
      message: error.message,
    });
  }
}
