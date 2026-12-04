const adminToken = localStorage.getItem("adminToken");
const articleForm = document.querySelector("#create-article-form");
articleForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  const formData = new FormData(articleForm);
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
});
