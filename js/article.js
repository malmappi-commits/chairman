const params = new URLSearchParams(window.location.search);
const articleId = params.get("id");
const articleDetails = document.querySelector(".article-details");
const articleTitle = document.querySelector(".article-title");
const articleCategory = document.querySelector(".article-category");
const articleDate = document.querySelector(".article-date");
const articleImage = document.querySelector(".featured-image");
const articleExcerpt = document.querySelector(".article-excerpt");
const articleContent = document.querySelector(".article-content");
async function fetchSingleNews() {
  const getNews = await fetch(
    `https://chairman-backend.onrender.com/api/news/${articleId}`,
  );
  if (!getNews.ok) {
    console.log("Could not retrieve article");
    return;
  }
  const result = await getNews.json();
  const article = result.response;
  articleTitle.innerHTML = article.title;
  articleCategory.innerHTML = article.category;
  const dateString = new Date(article.date);
  articleDate.textContent = dateString.toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
  articleImage.src = article.image;
  articleImage.alt = article.title;
  articleExcerpt.innerHTML = article.excerpt;
  articleContent.innerHTML = article.content;
}
fetchSingleNews();
