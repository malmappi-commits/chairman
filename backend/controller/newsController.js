import News from "../models/news.js";
export async function createNews(req, res) {
  try {
    const info = req.body;
    if (!req.file) {
      return res.status(400).json({ message: "Image is required" });
    }
    const infoImage = {
      ...info,
      image: req.file.path,
    };

    const CreatedInfo = await News.create(infoImage);
    return res.status(201).json({ CreatedInfo });
  } catch (error) {
    return res.status(500).json({ message: "could not create post" });
  }
}

export async function getNews(req, res) {
  try {
    const retrevedInfo = await News.find().sort({ createdAt: -1 });
    return res.status(200).json({ retrevedInfo });
  } catch (error) {
    return res.status(500).json({ message: "could not get post" });
  }
}
export async function getSingleNews(req, res) {
  try {
    const response = await News.findById(req.params.id);
    if (!response) {
      return res.status(404).json({ message: "Article not found" });
    }
    res.status(200).json({ response });
  } catch (error) {
    return res.status(400).json({ message: "could not get article" });
  }
}
