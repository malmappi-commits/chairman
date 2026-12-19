const newsFilter = document.querySelectorAll(".news-filter");

const newsGrid = document.querySelector(".news-grid");
async function fetchNews() {
  const response = await fetch(
    "https://chairman-backend.onrender.com/api/news/get",
  );
  const result = await response.json();
  const articles = result.retrevedInfo;
  newsGrid.innerHTML = "";
  let innerInfo = "";
  articles.forEach((article) => {
    innerInfo += `<article class="news-card" data-category="${article.category.toLowerCase().replaceAll(" ", "-")}">
              <div class="news-card-image">
                <img
                  src="${article.image[0]}"
                  alt="Official government activity"
                />
              </div>

              <div class="news-card-content">
                <span class="news-category">${article.category}</span>

                <h3>${article.title}</h3>

                <p>
                  ${article.excerpt}
                </p>

                <div class="news-meta">
                  <span>${article.date}</span>
                </div>

                <a href="article.html?id=${article._id}" class="news-read-more"> Read Article → </a>
              </div>
            </article>`;
  });
  newsGrid.innerHTML = innerInfo;
  const newsCard = document.querySelectorAll(".news-card");
  let filteredNews = [...newsCard];
  let currentPage = 1;
  const cardsPerpage = 4;
  let totalPages = Math.ceil(newsCard.length / cardsPerpage);
  newsFilter.forEach((button) => {
    button.addEventListener("click", () => {
      const selectedFilter = button.dataset.category;
      filteredNews = [...newsCard].filter((card) => {
        return (
          selectedFilter === "all" || card.dataset.category === selectedFilter
        );
      });
      currentPage = 1;
      totalPages = Math.ceil(filteredNews.length / cardsPerpage);
      renderPagination();
      displayNewsPage();
      newsFilter.forEach((filter) => {
        filter.classList.remove("active");
      });
      button.classList.add("active");
    });
  });

  function displayNewsPage() {
    const startIndex = (currentPage - 1) * cardsPerpage;
    const endIndex = startIndex + cardsPerpage;

    newsCard.forEach((card) => {
      card.style.display = "none";
    });

    filteredNews.forEach((card, index) => {
      if (index >= startIndex && index < endIndex) {
        card.style.display = "block";
      }
    });
  }

  const pageNumbers = document.querySelector(".page-numbers");
  function renderPagination() {
    pageNumbers.innerHTML = "";
    for (let i = 1; i <= totalPages; i++) {
      pageNumbers.innerHTML += `
    <button 
    type="button" 
    class="${i === currentPage ? "current-page" : ""}"
   >
    ${i}
  </button>`;
    }
  }
  renderPagination();
  const pagination = document.querySelector(".news-pagination");

  pagination.addEventListener("click", (event) => {
    if (event.target.tagName !== "BUTTON") return;

    const clickedButton = event.target;
    const buttonText = clickedButton.textContent;

    if (buttonText === "Previous") {
      if (currentPage > 1) {
        currentPage--;
      }
    } else if (buttonText === "Next →") {
      if (currentPage < totalPages) {
        currentPage++;
      }
    } else {
      currentPage = Number(buttonText);
    }

    displayNewsPage();

    renderPagination();
  });
  displayNewsPage();
}
fetchNews();
