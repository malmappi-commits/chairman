const logoutLinks = document.querySelectorAll(".logout-link");

logoutLinks.forEach((link) => {
  link.addEventListener("click", (event) => {
    event.preventDefault();

    const confirmLogout = confirm("Are you sure you want to log out?");

    if (!confirmLogout) return;

    localStorage.removeItem("adminToken");
    window.location.href = "admin-login.html";
  });
});
