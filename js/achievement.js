const achievementGrid = document.getElementById("achievement-grid");

async function getPublicAchievements() {
  try {
    const response = await fetch(
      "https://chairman-backend.onrender.com/api/achievements/get",
    );

    const result = await response.json();

    if (!response.ok) {
      throw new Error("Could not load achievements");
    }

    // Only display published achievements
    const publishedAchievements = result.achievements.filter(
      (item) => item.status === "Published",
    );

    if (publishedAchievements.length === 0) {
      achievementGrid.innerHTML =
        "<p>No achievements have been published yet.</p>";
      return;
    }

    let content = "";

    publishedAchievements.forEach((item) => {
      content += `
        <article class="achievement-card">
          <div class="achievement-image">
            <img
              src="${item.image}"
              alt="${item.title}"
            />
          </div>

          <div class="achievement-content">
            <span class="achievement-category">${item.category}</span>
            <h3>${item.title}</h3>
            <p>${item.description}</p>
            <span class="achievement-year">${item.year}</span>
          </div>
        </article>
      `;
    });

    achievementGrid.innerHTML = content;
  } catch (error) {
    console.error("Public achievements error:", error);
    achievementGrid.innerHTML =
      "<p>Unable to load achievements. Please try again later.</p>";
  }
}

getPublicAchievements();
