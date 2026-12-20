import Achievement from "../models/achievement.js";

// Create achievement
export async function createAchievement(req, res) {
  try {
    if (!req.files || req.files.length === 0) {
      return res
        .status(400)
        .json({ message: "At least one achievement image is required" });
    }

    const achievementData = {
      ...req.body,
      image: req.files.map((file) => file.path),
    };

    const achievement = await Achievement.create(achievementData);

    return res.status(201).json({
      message: "Achievement created successfully",
      achievement,
    });
  } catch (error) {
    console.error("Create achievement error:", error);
    return res.status(500).json({ message: error.message });
  }
}

// Get all achievements
export async function getAchievements(req, res) {
  try {
    const achievements = await Achievement.find().sort({ createdAt: -1 });

    return res.status(200).json({ achievements });
  } catch (error) {
    console.error("Get achievements error:", error);
    return res.status(500).json({ message: error.message });
  }
}

// Get one achievement
export async function getSingleAchievement(req, res) {
  try {
    const achievement = await Achievement.findById(req.params.id);

    if (!achievement) {
      return res.status(404).json({ message: "Achievement not found" });
    }

    return res.status(200).json({ achievement });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
}

// Update achievement
export async function updateAchievement(req, res) {
  try {
    const updates = { ...req.body };

    if (req.files && req.files.length > 0) {
      updates.image = req.files.map((file) => file.path);
    }

    const achievement = await Achievement.findByIdAndUpdate(
      req.params.id,
      updates,
      { new: true, runValidators: true },
    );

    if (!achievement) {
      return res.status(404).json({ message: "Achievement not found" });
    }

    return res.status(200).json({
      message: "Achievement updated successfully",
      achievement,
    });
  } catch (error) {
    console.error("Update achievement error:", error);
    return res.status(500).json({ message: error.message });
  }
}

// Delete achievement
export async function deleteAchievement(req, res) {
  try {
    const achievement = await Achievement.findByIdAndDelete(req.params.id);

    if (!achievement) {
      return res.status(404).json({ message: "Achievement not found" });
    }

    return res.status(200).json({
      message: "Achievement deleted successfully",
    });
  } catch (error) {
    console.error("Delete achievement error:", error);
    return res.status(500).json({ message: error.message });
  }
}
