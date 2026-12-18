const articlesTable = document.querySelector("#articles-table-body");
const totalArticles = document.querySelector("#total-articles");
const searchInput = document.querySelector("#article-search");
const categoryFilter = document.querySelector("#category-filter");
const pagination = document.querySelector("#article-pagination");
const paginationInfo = document.querySelector("#pagination-info");
const paginationButtons = document.querySelector("#pagination-buttons");

const adminToken = localStorage.getItem("adminToken");

let allArticles = [];
let currentPage = 1;
const articlesPerPage = 8;

// FETCH ARTICLES
async function getArticles() {
  try {
    const response = await fetch(
      "https://chairman-backend.onrender.com/api/news/get",
    );
    const result = await response.json();

    if (!response.ok) {
      throw new Error("Could not load articles");
    }

    allArticles = result.retrevedInfo;
    totalArticles.textContent = allArticles.length;

    displayArticles();
  } catch (error) {
    console.error("News loading error:", error);
    articlesTable.innerHTML = `
      <tr>
        <td colspan="4">Could not load articles. Please refresh.</td>
      </tr>
    `;
    totalArticles.textContent = "!";
  }
}

// FILTER ARTICLES
function getFilteredArticles() {
  const searchValue = searchInput.value.toLowerCase().trim();
  const categoryValue = categoryFilter.value;

  return allArticles.filter((article) => {
    const matchesSearch =
      article.title.toLowerCase().includes(searchValue) ||
      article.excerpt.toLowerCase().includes(searchValue);

    const matchesCategory =
      !categoryValue || article.category === categoryValue;

    return matchesSearch && matchesCategory;
  });
}

// DISPLAY ARTICLES
function displayArticles() {
  const filteredArticles = getFilteredArticles();

  const totalPages = Math.ceil(filteredArticles.length / articlesPerPage);

  if (currentPage > totalPages) {
    currentPage = Math.max(1, totalPages);
  }

  const startIndex = (currentPage - 1) * articlesPerPage;
  const visibleArticles = filteredArticles.slice(
    startIndex,
    startIndex + articlesPerPage,
  );

  articlesTable.innerHTML = "";

  if (filteredArticles.length === 0) {
    articlesTable.innerHTML = `
      <tr>
        <td colspan="4" class="empty-state">
          <i class="fa-regular fa-newspaper"></i>
          <h3>No articles found</h3>
          <p>Try another search or category.</p>
        </td>
      </tr>
    `;
  } else {
    visibleArticles.forEach((article) => {
      const row = document.createElement("tr");

      row.innerHTML = `
        <td>
          <div class="article-info">
            <img src="${article.image[0]}" alt="">
            <span>${article.title}</span>
          </div>
        </td>
        <td>${article.category}</td>
        <td>${new Date(article.date).toLocaleDateString()}</td>
        <td>
          <div class="action-buttons">
            <button class="edit-btn" data-id="${article._id}" title="Edit">
              <i class="fa-solid fa-pen"></i>
            </button>
            <button class="delete-btn" data-id="${article._id}" title="Delete">
              <i class="fa-solid fa-trash"></i>
            </button>
          </div>
        </td>
      `;

      articlesTable.appendChild(row);
    });
  }

  displayPagination(filteredArticles.length, totalPages);
}

// PAGINATION
function displayPagination(totalItems, totalPages) {
  paginationButtons.innerHTML = "";

  if (totalItems === 0) {
    paginationInfo.textContent = "Showing 0 articles";
    return;
  }

  const start = (currentPage - 1) * articlesPerPage + 1;
  const end = Math.min(currentPage * articlesPerPage, totalItems);

  paginationInfo.textContent = `Showing ${start}-${end} of ${totalItems} articles`;

  const previousButton = document.createElement("button");
  previousButton.innerHTML = '<i class="fa-solid fa-chevron-left"></i>';
  previousButton.disabled = currentPage === 1;
  previousButton.addEventListener("click", () => {
    currentPage--;
    displayArticles();
  });

  const nextButton = document.createElement("button");
  nextButton.innerHTML = '<i class="fa-solid fa-chevron-right"></i>';
  nextButton.disabled = currentPage === totalPages;
  nextButton.addEventListener("click", () => {
    currentPage++;
    displayArticles();
  });

  paginationButtons.append(previousButton, nextButton);
}

// SEARCH
searchInput.addEventListener("input", () => {
  currentPage = 1;
  displayArticles();
});

// CATEGORY FILTER
categoryFilter.addEventListener("change", () => {
  currentPage = 1;
  displayArticles();
});

// EDIT AND DELETE
articlesTable.addEventListener("click", async (e) => {
  const editButton = e.target.closest(".edit-btn");
  const deleteButton = e.target.closest(".delete-btn");

  if (editButton) {
    window.location.href = `admin-create-news.html?id=${editButton.dataset.id}`;
  }

  if (deleteButton) {
    const articleId = deleteButton.dataset.id;

    const confirmDelete = confirm(
      "Are you sure you want to delete this article? This action cannot be undone.",
    );

    if (!confirmDelete) return;

    try {
      const response = await fetch(
        `https://chairman-backend.onrender.com/api/news/delete/${articleId}`,
        {
          method: "DELETE",
          headers: {
            Authorization: `Bearer ${adminToken}`,
          },
        },
      );

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Could not delete article");
      }

      alert("Article deleted successfully!");
      await getArticles();
    } catch (error) {
      console.error("Delete article error:", error);
      alert(error.message);
    }
  }
});

// INITIAL LOAD
getArticles();
