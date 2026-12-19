const params = new URLSearchParams(window.location.search);
const articleId = params.get("id");
const articleDetails = document.querySelector(".article-details");
const articleTitle = document.querySelector(".article-title");
const articleCategory = document.querySelector(".article-category");
const articleDate = document.querySelector(".article-date");
const articleImage = document.querySelector(".article-gallery");
const articleExcerpt = document.querySelector(".article-excerpt");
const articleContent = document.querySelector(".article-content");
const lightbox = document.querySelector("#lightbox");
const lightboxImage = document.querySelector(".lightbox-image");
const closeButton = document.querySelector(".lightbox-close");
const prevButton = document.querySelector(".lightbox-prev");
const nextButton = document.querySelector(".lightbox-next");
let currentImageIndex = 0;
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
  for (const imageUrl of article.image) {
    const imgElement = document.createElement("img");
    imgElement.src = imageUrl;
    imgElement.alt = "Article Image";
    articleImage.appendChild(imgElement);
    imgElement.addEventListener("click", () => {
      currentImageIndex = Array.from(articleImage.children).indexOf(imgElement);
      lightboxImage.src = imageUrl;
      lightbox.classList.add("active");
    });
  }
  articleExcerpt.innerHTML = article.excerpt;
  articleContent.innerHTML = article.content;
  closeButton.addEventListener("click", () => {
    lightbox.classList.remove("active");
  });
  prevButton.addEventListener("click", () => {
    currentImageIndex =
      (currentImageIndex - 1 + article.image.length) % article.image.length;
    lightboxImage.src = article.image[currentImageIndex];
  });
  nextButton.addEventListener("click", () => {
    currentImageIndex = (currentImageIndex + 1) % article.image.length;
    lightboxImage.src = article.image[currentImageIndex];
    console.log(currentImageIndex);
  });
  lightbox.addEventListener("click", (event) => {
    if (event.target === lightbox) {
      lightbox.classList.remove("active");
    }
  });
}
fetchSingleNews();
