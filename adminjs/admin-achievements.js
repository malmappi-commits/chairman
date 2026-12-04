const achievementList = document.getElementById("achievement-list");
const totalAchievements = document.getElementById("total-achievements");
const publishedAchievements = document.getElementById("published-achievements");
const achievementFilter = document.getElementById("achievement-filter");

let achievements = [];

async function getAchievements() {
  try {
    const response = await fetch(
      "https://chairman-backend.onrender.com/api/achievements/get",
    );

    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.message || "Could not load achievements");
    }

    achievements = result.achievements;

    totalAchievements.textContent = achievements.length;

    const publishedCount = achievements.filter(
      (item) => item.status === "Published",
    ).length;

    publishedAchievements.textContent = `${publishedCount} published achievements`;

    displayAchievements();
  } catch (error) {
    console.error("Achievement loading error:", error);
    achievementList.innerHTML = "<p>Could not load achievements.</p>";
  }
}

function displayAchievements() {
  const selectedCategory = achievementFilter.value;

  const filteredAchievements = achievements.filter((item) => {
    return !selectedCategory || item.category === selectedCategory;
  });

  achievementList.innerHTML = "";

  if (filteredAchievements.length === 0) {
    achievementList.innerHTML = "<p>No achievements found.</p>";
    return;
  }

  let content = "";

  filteredAchievements.forEach((item) => {
    const statusClass =
      item.status === "Published" ? "published-status" : "draft-status";

    content += `
      <article class="achievement-card">
        <div class="achievement-icon">
          <i class="fa-solid fa-award"></i>
        </div>

        <div class="achievement-details">
          <span class="achievement-category">${item.category}</span>
          <h3>${item.title}</h3>
          <p>${item.description}</p>

          <div class="achievement-meta">
            <span>${item.year}</span>
            <span class="${statusClass}">${item.status}</span>
          </div>
        </div>

        <div class="achievement-actions">
          <button title="Edit" data-edit="${item._id}">
            <i class="fa-regular fa-pen-to-square"></i>
          </button>

          <button title="Delete" class="delete-btn" data-delete="${item._id}">
            <i class="fa-regular fa-trash-can"></i>
          </button>
        </div>
      </article>
    `;
  });

  achievementList.innerHTML = content;
}

achievementFilter.addEventListener("change", displayAchievements);

achievementList.addEventListener("click", async (event) => {
  const deleteButton = event.target.closest("[data-delete]");
  const editButton = event.target.closest("[data-edit]");

  if (editButton) {
    const id = editButton.dataset.edit;
    window.location.href = `admin-add-achievement.html?id=${id}`;
    return;
  }

  if (!deleteButton) return;

  const id = deleteButton.dataset.delete;

  if (!confirm("Are you sure you want to delete this achievement?")) {
    return;
  }

  try {
    const response = await fetch(
      `https://chairman-backend.onrender.com/api/achievements/delete/${id}`,
      {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${localStorage.getItem("adminToken")}`,
        },
      },
    );

    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.message || "Could not delete achievement");
    }

    alert("Achievement deleted successfully.");
    getAchievements();
  } catch (error) {
    console.error("Delete error:", error);
    alert(error.message);
  }
});

getAchievements();
