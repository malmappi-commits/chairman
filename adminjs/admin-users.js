const adminList = document.getElementById("admin-list");

const totalAdmins = document.getElementById("total-admins");
const activeAdmins = document.getElementById("active-admins");
const superAdmins = document.getElementById("super-admins");
const adminSearch = document.getElementById("admin-search");

let allAdmins = [];

const token = localStorage.getItem("adminToken");

// GET ADMINISTRATORS
async function getAdmins() {
  try {
    const response = await fetch(
      "https://chairman-backend.onrender.com/api/auth/admins",
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      },
    );

    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.message || "Could not load administrators");
    }

    allAdmins = result.admins;

    totalAdmins.textContent = result.statistics.totalAdmins;
    activeAdmins.textContent = result.statistics.activeAdmins;
    superAdmins.textContent = result.statistics.superAdmins;

    displayAdmins(allAdmins);
  } catch (error) {
    console.error("Administrators error:", error);
    adminList.innerHTML = `<tr><td colspan="5">${error.message}</td></tr>`;
  }
}

// DISPLAY ADMINISTRATORS
function displayAdmins(admins) {
  adminList.innerHTML = "";

  if (admins.length === 0) {
    adminList.innerHTML = `
      <tr>
        <td colspan="5">No administrators found.</td>
      </tr>
    `;
    return;
  }

  let content = "";

  admins.forEach((admin) => {
    content += `
      <tr>
        <td>${admin.name}</td>
        <td>${admin.email}</td>
        <td>${admin.role === "superadmin" ? "Super Admin" : "Admin"}</td>
        <td>
          <span class="status-badge">
            ${admin.isActive ? "Active" : "Inactive"}
          </span>
        </td>
        <td>
          ${
            admin.role === "superadmin"
              ? `<span>Protected</span>`
              : `<button
                  class="status-toggle"
                  data-id="${admin._id}"
                  data-status="${admin.isActive}"
                >
                  ${admin.isActive ? "Deactivate" : "Activate"}
                </button>`
          }
        </td>
      </tr>
    `;
  });

  adminList.innerHTML = content;
}

// SEARCH ADMINISTRATORS
adminSearch.addEventListener("input", () => {
  const searchValue = adminSearch.value.toLowerCase().trim();

  const filteredAdmins = allAdmins.filter((admin) =>
    `${admin.name} ${admin.email} ${admin.role}`
      .toLowerCase()
      .includes(searchValue),
  );

  displayAdmins(filteredAdmins);
});

// ACTIVATE / DEACTIVATE ACCOUNT
adminList.addEventListener("click", async (event) => {
  const button = event.target.closest(".status-toggle");

  if (!button) return;

  const id = button.dataset.id;
  const currentStatus = button.dataset.status === "true";
  const newStatus = !currentStatus;

  const confirmed = confirm(
    `Are you sure you want to ${newStatus ? "activate" : "deactivate"} this account?`,
  );

  if (!confirmed) return;

  try {
    const response = await fetch(
      `https://chairman-backend.onrender.com/api/auth/admins/${id}/status`,
      {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ isActive: newStatus }),
      },
    );

    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.message || "Could not update account");
    }

    alert(result.message);
    getAdmins();
  } catch (error) {
    alert(error.message);
  }
});

// INITIAL LOAD
getAdmins();
