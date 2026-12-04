const achievementForm = document.getElementById("achievement-form");
const params = new URLSearchParams(window.location.search);
const achievementId = params.get("id");

if (achievementId) {
  loadAchievement();
}
async function loadAchievement() {
  try {
    const response = await fetch(
      `https://chairman-backend.onrender.com/api/achievements/${achievementId}`,
    );

    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.message || "Could not load achievement");
    }

    const achievement = result.achievement;

    document.getElementById("achievement-title").value = achievement.title;
    document.getElementById("achievement-category").value =
      achievement.category;
    document.getElementById("achievement-description").value =
      achievement.description;
    document.getElementById("achievement-status").value = achievement.status;
    document.getElementById("achievement-date").value =
      `${achievement.year}-01-01`;
  } catch (error) {
    console.error("Load achievement error:", error);
    alert(error.message);
  }
}
achievementForm.addEventListener("submit", async (event) => {
  event.preventDefault();

  const title = document.getElementById("achievement-title").value.trim();
  const category = document.getElementById("achievement-category").value;
  const date = document.getElementById("achievement-date").value;
  const description = document
    .getElementById("achievement-description")
    .value.trim();
  const image = document.getElementById("achievement-image").files[0];
  const status = document.getElementById("achievement-status").value;

  if (!image && !achievementId) {
    alert("Please select an achievement image.");
    return;
  }

  const achievementData = new FormData();

  achievementData.append("title", title);
  achievementData.append("category", category);
  achievementData.append("year", new Date(`${date}T00:00:00`).getFullYear());
  achievementData.append("description", description);
  achievementData.append("image", image);
  achievementData.append("status", status);

  const token = localStorage.getItem("adminToken");

  try {
    const url = achievementId
      ? `https://chairman-backend.onrender.com/api/achievements/update/${achievementId}`
      : "https://chairman-backend.onrender.com/api/achievements/create";

    const response = await fetch(url, {
      method: achievementId ? "PATCH" : "POST",
      headers: {
        Authorization: `Bearer ${token}`,
      },
      body: achievementData,
    });

    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.message || "Could not save achievement");
    }

    alert(
      achievementId
        ? "Achievement updated successfully!"
        : "Achievement created successfully!",
    );

    achievementForm.reset();

    window.location.href = "admin-achievements.html";
  } catch (error) {
    console.error("Achievement error:", error);
    alert(error.message);
  }
});
