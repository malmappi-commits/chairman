import News from "../models/news.js";
import cloudinary from "../configs/cloudinary.js";

// Extract Cloudinary public ID from image URL

function getCloudinaryPublicId(imageUrl) {
  try {
    const url = new URL(imageUrl);

    // Only process images hosted on Cloudinary
    if (!url.hostname.endsWith("cloudinary.com")) {
      return null;
    }

    const pathname = url.pathname;
    const uploadPath = "/upload/";
    const uploadIndex = pathname.indexOf(uploadPath);

    if (uploadIndex === -1) return null;

    let publicId = pathname.slice(uploadIndex + uploadPath.length);

    publicId = publicId.replace(/^v\d+\//, "");

    return publicId.replace(/\.[^/.]+$/, "");
  } catch (error) {
    return null;
  }
}

// CREATE NEWS
export async function createNews(req, res) {
  try {
    const info = req.body;

    if (req.files.length < 1 || req.files.length > 4) {
      return res
        .status(400)
        .json({ message: "Between 1 and 4 images are required" });
    }

    const infoImage = {
      ...info,
      image: req.files.map((file) => file.path),
    };

    const CreatedInfo = await News.create(infoImage);
    return res.status(201).json({ CreatedInfo });
  } catch (error) {
    console.error("Create news error:", error);
    return res.status(500).json({ message: "could not create post" });
  }
}

// GET ALL NEWS
export async function getNews(req, res) {
  try {
    const retrevedInfo = await News.find().sort({ createdAt: -1 });
    return res.status(200).json({ retrevedInfo });
  } catch (error) {
    console.error("Get news error:", error);
    return res.status(500).json({ message: "could not get post" });
  }
}

// GET SINGLE NEWS
export async function getSingleNews(req, res) {
  try {
    const response = await News.findById(req.params.id);

    if (!response) {
      return res.status(404).json({ message: "Article not found" });
    }

    return res.status(200).json({ response });
  } catch (error) {
    return res.status(400).json({ message: "could not get article" });
  }
}

// UPDATE NEWS

export async function updateNews(req, res) {
  try {
    const existingNews = await News.findById(req.params.id);

    if (!existingNews) {
      return res.status(404).json({ message: "Article not found" });
    }

    const updates = { ...req.body };

    if (req.files && req.files.length > 0 && existingNews.image) {
      updates.image = req.files.map((file) => file.path);
    }

    const updatedNews = await News.findByIdAndUpdate(req.params.id, updates, {
      returnDocument: "after",
      runValidators: true,
    });

    // Clean up old image only if a replacement was uploaded
    if (req.files && existingNews.image) {
      for (const imageUrl of existingNews.image) {
        const oldPublicId = getCloudinaryPublicId(imageUrl);

        if (oldPublicId) {
          try {
            await cloudinary.uploader.destroy(oldPublicId);
          } catch (error) {
            console.error("Old news image cleanup error:", error);
          }
        }
      }
    }

    return res.status(200).json({
      message: "Article updated successfully",
      updatedNews,
    });
  } catch (error) {
    console.error("Update news error:", error);
    return res.status(500).json({ message: error.message });
  }
}

// DELETE NEWS

export async function deleteNews(req, res) {
  try {
    const article = await News.findById(req.params.id);

    if (!article) {
      return res.status(404).json({ message: "Article not found" });
    }

    // Delete from Cloudinary only if it is a Cloudinary image
    for (const imageUrl of article.image) {
      const publicId = getCloudinaryPublicId(imageUrl);
      if (publicId) {
        await cloudinary.uploader.destroy(publicId);
      }
    }

    // Delete article from MongoDB
    await News.findByIdAndDelete(req.params.id);

    return res.status(200).json({
      message: "Article deleted successfully",
    });
  } catch (error) {
    console.error("Delete news error:", error);
    return res.status(500).json({ message: error.message });
  }
}
