const imageInput = document.querySelector("#image-file");
const imagePreview = document.querySelector("#image-preview");
const img = imagePreview.querySelector("img");
const removeImage = document.querySelector("#remove-image");
const imageForm = document.querySelector("#add-image-form");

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

    img.src = selectedImage.image;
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

// IMAGE PREVIEW
imageInput.addEventListener("change", () => {
  if (imageUrl) URL.revokeObjectURL(imageUrl);
  imageUrl = "";

  const image = imageInput.files[0];
  if (!image) return;

  if (!["image/jpeg", "image/png", "image/webp"].includes(image.type)) {
    alert("Please select a JPEG, PNG or WEBP image.");
    imageInput.value = "";
    return;
  }

  imageUrl = URL.createObjectURL(image);
  img.src = imageUrl;
  imagePreview.hidden = false;
});

// REMOVE IMAGE PREVIEW
removeImage.addEventListener("click", () => {
  img.src = "";
  imagePreview.hidden = true;
  imageInput.value = "";

  if (imageUrl) URL.revokeObjectURL(imageUrl);
  imageUrl = "";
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
