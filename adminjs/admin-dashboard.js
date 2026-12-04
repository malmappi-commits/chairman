const recentArticles = document.getElementById("recent-articles");
const totalNews = document.getElementById("total-news");
const totalGallery = document.getElementById("total-gallery");
const totalAchievement = document.getElementById("total-achievement");
const totalPublished = document.getElementById("total-published");

// GET NEWS
async function getDashboardNews() {
  try {
    const response = await fetch(
      "https://chairman-backend.onrender.com/api/news/get",
    );
    const result = await response.json();

    if (!response.ok) throw new Error("Could not load news");

    const news = result.retrevedInfo;

    totalNews.textContent = news.length;

    recentArticles.innerHTML = "";

    let content = "";

    news.slice(0, 5).forEach((article) => {
      content += `
        <tr>
          <td>${article.title}</td>
          <td>${article.category}</td>
          <td>${new Date(article.date).toLocaleDateString()}</td>
          <td><span class="status-badge">Published</span></td>
        </tr>
      `;
    });

    if (news.length === 0) {
      recentArticles.innerHTML = `
        <tr>
          <td colspan="4">No articles available yet.</td>
        </tr>
      `;
    } else {
      recentArticles.innerHTML = content;
    }

    return news.length;
  } catch (error) {
    console.error("Dashboard news error:", error);
    totalNews.textContent = "!";
    return 0;
  }
}

// GET GALLERY
async function getDashboardGallery() {
  try {
    const response = await fetch(
      "https://chairman-backend.onrender.com/api/gallery/getimage",
    );
    const result = await response.json();

    if (!response.ok) throw new Error("Could not load gallery");

    const gallery = result.imageInfo;
    totalGallery.textContent = gallery.length;
  } catch (error) {
    console.error("Dashboard gallery error:", error);
    totalGallery.textContent = "!";
  }
}

// GET ACHIEVEMENTS
async function getDashboardAchievements() {
  try {
    const response = await fetch(
      "https://chairman-backend.onrender.com/api/achievements/get",
    );
    const result = await response.json();

    if (!response.ok) throw new Error("Could not load achievements");

    const achievements = result.achievements;

    totalAchievement.textContent = achievements.length;

    const publishedAchievements = achievements.filter(
      (item) => item.status === "Published",
    );

    return publishedAchievements.length;
  } catch (error) {
    console.error("Dashboard achievements error:", error);
    totalAchievement.textContent = "!";
    return 0;
  }
}

// GET PUBLISHED UPDATES
async function getPublishedUpdates() {
  const newsCount = await getDashboardNews();
  const achievementCount = await getDashboardAchievements();

  totalPublished.textContent = newsCount + achievementCount;
}

// LOAD DASHBOARD
async function loadDashboard() {
  await Promise.all([getDashboardGallery(), getPublishedUpdates()]);
}

loadDashboard();
