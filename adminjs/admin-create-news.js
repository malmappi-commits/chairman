const adminToken = localStorage.getItem("adminToken");
const articleForm = document.querySelector("#create-article-form");
const existingImages = document.querySelector("#existing-images");
const params = new URLSearchParams(window.location.search);
const articleId = params.get("id");
const imageInput = document.querySelector("#image-file");
imageInput.required = !articleId;
async function loadArticle() {
  try {
    const response = await fetch(
      `https://chairman-backend.onrender.com/api/news/${articleId}`,
    );
    if (!response.ok) {
      throw new Error("Could not load article");
    }
    const result = await response.json();
    const article = result.response;
    existingImages.innerHTML = "";
    article.image.forEach((imageUrl) => {
      const imgElement = document.createElement("img");
      imgElement.src = imageUrl;
      imgElement.alt = "Article Image";
      imgElement.classList.add("existing-article-image");
      existingImages.appendChild(imgElement);
    });
    articleForm.querySelector("#article-title").value = article.title;
    articleForm.querySelector("#article-category").value = article.category;
    articleForm.querySelector("#article-excerpt").value = article.excerpt;
    articleForm.querySelector("#article-content").value = article.content;
    // Populate the form with the article data
  } catch (error) {
    console.error(error);
  }
}
if (articleId) {
  // Edit mode
  loadArticle();
} else {
  // Create mode
}
articleForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  const formData = new FormData(articleForm);
  if (articleId) {
    try {
      const response = await fetch(
        `https://chairman-backend.onrender.com/api/news/update/${articleId}`,
        {
          method: "PATCH",
          headers: {
            Authorization: `Bearer ${adminToken}`,
          },

          body: formData,
        },
      );
      if (!response.ok) {
        throw new Error("Could not update article");
      }
      const result = await response.json();
      alert("Article updated successfully!");
      articleForm.reset();
    } catch (error) {
      console.error(error);
    }
  } else {
    try {
      const response = await fetch(
        "https://chairman-backend.onrender.com/api/news/post",
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${adminToken}`,
          },

          body: formData,
        },
      );
      if (!response.ok) {
        throw new Error("Could not publish article");
      }
      const result = await response.json();
      alert("Article published successfully!");
      articleForm.reset();
    } catch (error) {
      console.error(error);
    }
  }
});
const previewUrls = [];

imageInput.addEventListener("change", () => {
  const selectedFiles = imageInput.files;
  for (const img of previewUrls) {
    URL.revokeObjectURL(img); // Clean up the old object URL
  }
  previewUrls.length = 0;
  existingImages.innerHTML = "";

  for (const file of selectedFiles) {
    const imgElement = document.createElement("img");
    const imageUrl = URL.createObjectURL(file);
    previewUrls.push(imageUrl);
    imgElement.src = imageUrl;
    imgElement.alt = "Selected Article Image";
    imgElement.classList.add("existing-article-image");
    existingImages.appendChild(imgElement);
  }
});
