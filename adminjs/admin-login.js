const loginForm = document.getElementById("admin-login-form");
loginForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  const formData = new FormData(loginForm);
  const loginData = Object.fromEntries(formData);
  try {
    const response = await fetch(
      "https://chairman-backend.onrender.com/api/auth/login",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(loginData),
      },
    );
    if (!response.ok) {
      throw new Error("could not login");
    }
    const result = await response.json();
    localStorage.removeItem("adminToken");
    localStorage.setItem("adminToken", result.token);
    window.location.href = "admin.html";
  } catch (error) {
    console.error(error);
  }
});
