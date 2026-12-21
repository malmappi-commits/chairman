const params = new URLSearchParams(window.location.search);
const galleryId = params.get("id");

const galleryTitle = document.querySelector(".article-title");
const galleryCategory = document.querySelector(".article-category");
const galleryDate = document.querySelector(".article-date");
const galleryImage = document.querySelector(".article-gallery");
const galleryContent = document.querySelector(".article-content");

const lightbox = document.querySelector("#lightbox");
const lightboxImage = document.querySelector(".lightbox-image");
const closeButton = document.querySelector(".lightbox-close");
const prevButton = document.querySelector(".lightbox-prev");
const nextButton = document.querySelector(".lightbox-next");

let currentImageIndex = 0;

async function fetchSingleGallery() {
  const getGallery = await fetch(
    `https://chairman-backend.onrender.com/api/gallery/getimage/${galleryId}`,
  );

  if (!getGallery.ok) {
    console.log("Could not retrieve gallery item");
    return;
  }

  const result = await getGallery.json();
  const gallery = result.imageInfo;

  galleryTitle.textContent = gallery.title;
  galleryCategory.textContent = gallery.category;

  const dateString = new Date(gallery.date);

  galleryDate.textContent = dateString.toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  for (const imageUrl of gallery.image) {
    const imgElement = document.createElement("img");

    imgElement.src = imageUrl;
    imgElement.alt = gallery.title;

    galleryImage.appendChild(imgElement);

    imgElement.addEventListener("click", () => {
      currentImageIndex = Array.from(galleryImage.children).indexOf(imgElement);

      lightboxImage.src = imageUrl;
      lightbox.classList.add("active");
    });
  }

  galleryContent.textContent = gallery.description;

  closeButton.addEventListener("click", () => {
    lightbox.classList.remove("active");
  });

  prevButton.addEventListener("click", () => {
    currentImageIndex =
      (currentImageIndex - 1 + gallery.image.length) % gallery.image.length;

    lightboxImage.src = gallery.image[currentImageIndex];
  });

  nextButton.addEventListener("click", () => {
    currentImageIndex = (currentImageIndex + 1) % gallery.image.length;

    lightboxImage.src = gallery.image[currentImageIndex];
  });

  lightbox.addEventListener("click", (event) => {
    if (event.target === lightbox) {
      lightbox.classList.remove("active");
    }
  });
}

fetchSingleGallery();
