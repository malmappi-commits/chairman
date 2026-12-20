const galleryGrid = document.getElementById("gallery-grid");
const totalImages = document.getElementById("total-images");
const searchInput = document.getElementById("gallery-search");
const categoryFilter = document.getElementById("gallery-filter");
const emptyGallery = document.getElementById("empty-gallery");
const pagination = document.getElementById("gallery-pagination");

let allImages = [];
let currentPage = 1;
const imagesPerPage = 9;

async function getGallery() {
  try {
    const response = await fetch(
      "https://chairman-backend.onrender.com/api/gallery/getimage",
    );

    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.message || "Could not load gallery");
    }

    allImages = result.imageInfo;
    totalImages.textContent = allImages.length;

    displayGallery();
  } catch (error) {
    console.error("Gallery error:", error);
    galleryGrid.innerHTML = "<p>Unable to load photographs.</p>";
  }
}

function displayGallery() {
  const searchValue = searchInput.value.toLowerCase().trim();
  const selectedCategory = categoryFilter.value;

  const filteredImages = allImages.filter((image) => {
    const matchesSearch =
      image.title.toLowerCase().includes(searchValue) ||
      image.description.toLowerCase().includes(searchValue);

    const matchesCategory =
      !selectedCategory || image.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  const totalPages = Math.ceil(filteredImages.length / imagesPerPage);

  if (currentPage > totalPages) {
    currentPage = 1;
  }

  const startIndex = (currentPage - 1) * imagesPerPage;
  const displayedImages = filteredImages.slice(
    startIndex,
    startIndex + imagesPerPage,
  );

  galleryGrid.innerHTML = "";

  emptyGallery.hidden = filteredImages.length !== 0;

  if (filteredImages.length === 0) {
    pagination.innerHTML = "";
    return;
  }

  let content = "";

  displayedImages.forEach((image) => {
    content += `
      <article class="gallery-card">
        <div class="image-wrapper">
          <img src="${image.image[0]}" alt="${image.title}" />
          <span class="image-category">${image.category}</span>
        </div>

        <div class="image-details">
          <h3>${image.title}</h3>
          <p>${image.description}</p>

          <p>
            <i class="fa-regular fa-calendar"></i>
            ${new Date(image.date).toLocaleDateString()}
          </p>

          <div class="image-actions">
            <button type="button" class="edit-btn" data-edit="${image._id}">
              <i class="fa-solid fa-pen"></i>
              Edit
            </button>

            <button type="button" class="delete-btn" data-delete="${image._id}">
              <i class="fa-regular fa-trash-can"></i>
              Delete
            </button>
          </div>
        </div>
      </article>
    `;
  });

  galleryGrid.innerHTML = content;

  displayPagination(totalPages);
}

function displayPagination(totalPages) {
  pagination.innerHTML = "";

  if (totalPages <= 1) return;

  let content = "";

  content += `
    <button type="button" data-page="${currentPage - 1}"
      ${currentPage === 1 ? "disabled" : ""}>
      <i class="fa-solid fa-chevron-left"></i>
    </button>
  `;

  for (let i = 1; i <= totalPages; i++) {
    content += `
      <button type="button" data-page="${i}"
        class="${currentPage === i ? "active" : ""}">
        ${i}
      </button>
    `;
  }

  content += `
    <button type="button" data-page="${currentPage + 1}"
      ${currentPage === totalPages ? "disabled" : ""}>
      <i class="fa-solid fa-chevron-right"></i>
    </button>
  `;

  pagination.innerHTML = content;
}

// SEARCH
searchInput.addEventListener("input", () => {
  currentPage = 1;
  displayGallery();
});

// CATEGORY FILTER
categoryFilter.addEventListener("change", () => {
  currentPage = 1;
  displayGallery();
});

// PAGINATION
pagination.addEventListener("click", (event) => {
  const button = event.target.closest("[data-page]");

  if (!button || button.disabled) return;

  currentPage = Number(button.dataset.page);
  displayGallery();
});

// EDIT AND DELETE
galleryGrid.addEventListener("click", async (event) => {
  const editButton = event.target.closest("[data-edit]");
  const deleteButton = event.target.closest("[data-delete]");

  if (editButton) {
    window.location.href = `admin-add-image.html?id=${editButton.dataset.edit}`;
  }

  if (deleteButton) {
    const confirmed = confirm(
      "Are you sure you want to delete this photograph?",
    );

    if (confirmed) {
      await deleteImage(deleteButton.dataset.delete);
    }
  }
});

async function deleteImage(id) {
  try {
    const response = await fetch(
      `https://chairman-backend.onrender.com/api/gallery/deleteimage/${id}`,
      {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${localStorage.getItem("adminToken")}`,
        },
      },
    );

    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.message || "Could not delete photograph");
    }

    alert("Photograph deleted successfully!");
    await getGallery();
  } catch (error) {
    alert(error.message);
  }
}

getGallery();
