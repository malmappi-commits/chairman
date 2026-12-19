const imageInput = document.querySelector("#image-file");
const imagePreview = document.querySelector("#image-preview");
const removeImage = document.querySelector("#remove-image");
const imageForm = document.querySelector("#add-image-form");
const previewImages = document.querySelector("#preview-images");

const adminToken = localStorage.getItem("adminToken");
const params = new URLSearchParams(window.location.search);
const imageId = params.get("id");

const submitButton = imageForm.querySelector('button[type="submit"]');
const pageHeading = document.querySelector(".topbar h2");
const mainHeading = document.querySelector(".page-intro h1");
let imageUrl = "";

// LOAD IMAGE FOR EDITING
if (imageId) {
  loadImage();
}

async function loadImage() {
  try {
    const response = await fetch(
      `https://chairman-backend.onrender.com/api/gallery/getimage`,
    );

    const result = await response.json();

    if (!response.ok) {
      throw new Error("Could not load image");
    }

    const selectedImage = result.imageInfo.find(
      (image) => image._id === imageId,
    );

    if (!selectedImage) {
      throw new Error("Photograph not found");
    }

    document.querySelector("#image-title").value = selectedImage.title;
    document.querySelector("#image-category").value = selectedImage.category;
    document.querySelector("#image-description").value =
      selectedImage.description;

    for (const imagePath of selectedImage.image) {
      const imageElement = document.createElement("img");
      imageElement.src = imagePath;
      imageElement.alt = "Selected photograph";
      previewImages.appendChild(imageElement);
    }
    imagePreview.hidden = false;

    imageInput.required = false;

    submitButton.innerHTML = `
      <i class="fa-solid fa-floppy-disk"></i>
      Update Photograph
    `;

    pageHeading.textContent = "Edit Image";
    mainHeading.textContent = "Edit Photograph";
  } catch (error) {
    console.error("Image loading error:", error);
    alert(error.message);
    window.location.href = "admin-gallery.html";
  }
}
const previewUrls = [];
// IMAGE PREVIEW
imageInput.addEventListener("change", () => {
  for (const url of previewUrls) {
    URL.revokeObjectURL(url);
  }

  previewUrls.length = 0;
  previewImages.innerHTML = "";
  if (imageInput.files.length > 4) {
    alert("You can upload a maximum of 4 images.");
    imageInput.value = "";
    return;
  }
  for (const file of imageInput.files) {
    if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) {
      previewImages.innerHTML = "";

      for (const url of previewUrls) {
        URL.revokeObjectURL(url);
      }

      previewUrls.length = 0;
      alert("Please select JPEG, PNG or WEBP images.");
      imageInput.value = "";
      return;
    }
    const img = document.createElement("img");
    const url = URL.createObjectURL(file);
    img.src = url;
    img.alt = "Selected photograph";
    previewImages.appendChild(img);
    previewUrls.push(url);
  }
  imagePreview.hidden = false;
});

// REMOVE IMAGE PREVIEW
removeImage.addEventListener("click", () => {
  previewImages.innerHTML = "";
  imagePreview.hidden = true;
  imageInput.value = "";

  for (const url of previewUrls) {
    URL.revokeObjectURL(url);
  }
  previewUrls.length = 0;
});

// CREATE OR UPDATE IMAGE
imageForm.addEventListener("submit", async (e) => {
  e.preventDefault();

  try {
    const formInfo = new FormData(imageForm);

    const url = imageId
      ? `https://chairman-backend.onrender.com/api/gallery/updateimage/${imageId}`
      : "https://chairman-backend.onrender.com/api/gallery/uploadimage";

    const response = await fetch(url, {
      method: imageId ? "PATCH" : "POST",
      headers: {
        Authorization: `Bearer ${adminToken}`,
      },
      body: formInfo,
    });

    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.message || "Could not save photograph");
    }

    alert(
      imageId
        ? "Photograph updated successfully!"
        : "Photograph added successfully!",
    );

    window.location.href = "admin-gallery.html";
  } catch (error) {
    console.error("Image submission error:", error);
    alert(error.message);
  }
});
