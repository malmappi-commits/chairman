const imageInput = document.querySelector("#image-file");
const imagePreview = document.querySelector("#image-preview");
const img = imagePreview.querySelector("img");
const removeImage = document.querySelector("#remove-image");
const adminToken = localStorage.getItem("adminToken");

let imageUrl = "";

imageInput.addEventListener("change", () => {
  if (imageUrl) URL.revokeObjectURL(imageUrl);
  imageUrl = "";

  const image = imageInput.files[0];
  if (!image) return;

  if (
    image.type !== "image/jpeg" &&
    image.type !== "image/png" &&
    image.type !== "image/webp"
  ) {
    imageInput.value = "";
    img.src = "";
    imagePreview.hidden = true;
    return;
  }

  imageUrl = URL.createObjectURL(image);
  img.src = imageUrl;
  imagePreview.hidden = false;
});

removeImage.addEventListener("click", () => {
  img.src = "";
  imagePreview.hidden = true;
  imageInput.value = "";

  if (imageUrl) URL.revokeObjectURL(imageUrl);
  imageUrl = "";
});
const imageForm = document.querySelector("#add-image-form");
imageForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  try {
    const formInfo = new FormData(imageForm);
    const result = await fetch(
      "http://localhost:2000/api/gallery/uploadimage",
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${adminToken}`,
        },
        body: formInfo,
      },
    );
    if (!result.ok) {
      throw new Error("could not publish image");
    }
    const response = await result.json();
    alert("Article published successfully!");
    imageForm.reset();
  } catch (error) {
    return console.error(error);
  }
});
