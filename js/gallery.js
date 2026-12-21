let imageDisplay = document.querySelector(".gallery-grid");
let pagination = document.querySelector(".gallery-pagination");
let currentPage = 1;
const imagesPerPage = 9;
let galleryImage = [];
let activeCategory = "all";
async function getImage() {
  const info = await fetch(
    "https://chairman-backend.onrender.com/api/gallery/getimage",
  );
  const response = await info.json();
  console.log(response);
  const result = response.imageInfo;
  galleryImage = result;
  displayedImages();
  const galleryFilter = document.querySelectorAll(".gallery-filter");
  galleryFilter.forEach((button) => {
    button.addEventListener("click", () => {
      activeCategory = button.dataset.category;
      currentPage = 1;

      galleryFilter.forEach((filter) => {
        filter.classList.remove("active");
      });

      button.classList.add("active");

      displayedImages();
    });
  });
}
getImage();
function displayedImages() {
  const filteredImages =
    activeCategory === "all"
      ? [...galleryImage]
      : [...galleryImage].filter(
          (card) =>
            card.category.toLowerCase().replaceAll(" ", "-") === activeCategory,
        );

  let totalPages = Math.ceil(filteredImages.length / imagesPerPage);

  if (currentPage > totalPages) {
    currentPage = 1;
  }

  let startDisplay = (currentPage - 1) * imagesPerPage;
  let endDisplay = startDisplay + imagesPerPage;

  const displayedImages = filteredImages.slice(startDisplay, endDisplay);

  imageDisplay.innerHTML = "";
  let innerContent = "";

  displayedImages.forEach((card) => {
    innerContent += `
    <a href="gallery-details.html?id=${card._id}" class="gallery-item"
      data-category="${card.category.toLowerCase().replaceAll(" ", "-")}">

      <img src="${card.image[0]}" alt="${card.title}" />

      <div class="gallery-overlay">
        <span>${card.category}</span>
        <h3>${card.title}</h3>
      </div>

    </a>
  `;
  });

  imageDisplay.innerHTML = innerContent;

  pagination.innerHTML = "";

  for (let i = 1; i <= totalPages; i++) {
    pagination.innerHTML += `<button class="${currentPage === i ? "active" : ""}" data-page="${i}">${i}</button>`;
  }

  const pageButtons = pagination.querySelectorAll("button");

  pageButtons.forEach((button) => {
    button.addEventListener("click", () => {
      currentPage = Number(button.dataset.page);
      displayedImages();
    });
  });
}
