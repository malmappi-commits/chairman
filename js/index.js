const newsGrid = document.getElementById("news-grid");
let innerContent = "";
async function fetchNews() {
  try {
    const response = await fetch(
      "https://chairman-backend.onrender.com/api/news/get",
    );
    const result = await response.json();
    if (!response.ok) {
      throw new Error("Could not load articles");
    }
    const allArticles = result.retrevedInfo;
    const newsestArticles = allArticles.slice(0, 3);
    newsestArticles.forEach((article) => {
      innerContent += `
        <article class="news-card">
            <div class="news-image">
              <img
                src="${article.image[0]}"
                alt="Community development event"
              />
            </div>

            <div class="news-content">
              <span class="news-date">${article.date}</span>
              <h3>${article.title}</h3>
              <p>
                ${article.excerpt}
              </p>
              <a href="news.html" class="text-link">Read More →</a>
            </div>
          </article>`;
    });
  } catch (error) {
    console.error("Error fetching news:", error);
  }
  newsGrid.innerHTML = innerContent;
}
fetchNews();
