const achievementForm = document.getElementById("achievement-form");
const achievementImageInput = document.getElementById("achievement-image");

const imagePreview = document.getElementById("image-preview");
const previewImages = document.getElementById("preview-images");
const removeImage = document.getElementById("remove-image");

const params = new URLSearchParams(window.location.search);
const achievementId = params.get("id");

let previewUrls = [];
let existingImages = [];

// Clean up temporary image URLs
function clearPreviewUrls() {
  for (const url of previewUrls) {
    URL.revokeObjectURL(url);
  }

  previewUrls = [];
}

// Display existing images when editing
function renderExistingImages() {
  previewImages.innerHTML = "";

  for (const imageUrl of existingImages) {
    const imgElement = document.createElement("img");

    imgElement.src = imageUrl;
    imgElement.alt = "Existing achievement image";

    previewImages.appendChild(imgElement);
  }

  imagePreview.hidden = existingImages.length === 0;
}

// Load achievement details when editing
if (achievementId) {
  loadAchievement();
}

async function loadAchievement() {
  try {
    const response = await fetch(
      `https://chairman-backend.onrender.com/api/achievements/${achievementId}`,
    );

    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.message || "Could not load achievement");
    }

    const achievement = result.achievement;

    document.getElementById("achievement-title").value = achievement.title;

    document.getElementById("achievement-category").value =
      achievement.category;

    document.getElementById("achievement-description").value =
      achievement.description;

    document.getElementById("achievement-status").value = achievement.status;

    document.getElementById("achievement-date").value =
      `${achievement.year}-01-01`;

    // Store existing image URLs
    existingImages = Array.isArray(achievement.image)
      ? achievement.image
      : achievement.image
        ? [achievement.image]
        : [];

    renderExistingImages();
  } catch (error) {
    console.error("Load achievement error:", error);
    alert(error.message);
  }
}

// Preview selected images
achievementImageInput.addEventListener("change", () => {
  const selectedFiles = achievementImageInput.files;

  if (selectedFiles.length === 0) return;

  // Check maximum number of images
  if (selectedFiles.length > 4) {
    alert("You can only select up to 4 images.");

    achievementImageInput.value = "";
    renderExistingImages();
    return;
  }

  // Validate all selected files before creating previews
  for (const file of selectedFiles) {
    if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) {
      alert("Please select JPEG, PNG or WEBP images.");

      achievementImageInput.value = "";
      renderExistingImages();
      return;
    }
  }

  clearPreviewUrls();
  previewImages.innerHTML = "";

  for (const file of selectedFiles) {
    const imgElement = document.createElement("img");

    const imageUrl = URL.createObjectURL(file);

    imgElement.src = imageUrl;
    imgElement.alt = "Selected achievement image";

    previewImages.appendChild(imgElement);

    previewUrls.push(imageUrl);
  }

  imagePreview.hidden = false;
});

// Remove selected images
removeImage.addEventListener("click", () => {
  achievementImageInput.value = "";

  clearPreviewUrls();

  // Restore existing images if editing
  renderExistingImages();

  if (!achievementId) {
    previewImages.innerHTML = "";
    imagePreview.hidden = true;
  }
});

// Submit achievement form
achievementForm.addEventListener("submit", async (event) => {
  event.preventDefault();

  const title = document.getElementById("achievement-title").value.trim();

  const category = document.getElementById("achievement-category").value;

  const date = document.getElementById("achievement-date").value;

  const description = document
    .getElementById("achievement-description")
    .value.trim();

  const status = document.getElementById("achievement-status").value;

  const selectedFiles = achievementImageInput.files;

  // Validate image selection when creating
  if (!achievementId && selectedFiles.length === 0) {
    alert("Please select at least one achievement image.");
    return;
  }

  if (selectedFiles.length > 4) {
    alert("You can only upload up to 4 images.");
    return;
  }

  const achievementData = new FormData();

  achievementData.append("title", title);
  achievementData.append("category", category);
  achievementData.append("year", new Date(`${date}T00:00:00`).getFullYear());
  achievementData.append("description", description);
  achievementData.append("status", status);

  // Append each selected image
  for (const file of selectedFiles) {
    achievementData.append("images", file);
  }

  const token = localStorage.getItem("adminToken");

  try {
    const url = achievementId
      ? `https://chairman-backend.onrender.com/api/achievements/update/${achievementId}`
      : "https://chairman-backend.onrender.com/api/achievements/create";

    const response = await fetch(url, {
      method: achievementId ? "PATCH" : "POST",
      headers: {
        Authorization: `Bearer ${token}`,
      },
      body: achievementData,
    });

    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.message || "Could not save achievement");
    }

    alert(
      achievementId
        ? "Achievement updated successfully!"
        : "Achievement created successfully!",
    );

    achievementForm.reset();

    window.location.href = "admin-achievements.html";
  } catch (error) {
    console.error("Achievement error:", error);
    alert(error.message);
  }
});
