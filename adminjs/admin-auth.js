const token = localStorage.getItem("adminToken");
if (!token) {
  window.location.href = "admin-login.html";
}

async function confirmToken() {
  try {
    const response = await fetch(
      "https://chairman-backend.onrender.com/api/auth/me",
      {
        method: "GET",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      },
    );
    if (!response.ok) {
      throw new Error("invalid token");
    }
  } catch (error) {
    console.error(error);
    localStorage.removeItem("adminToken");
    window.location.href = "admin-login.html";
  }
}
confirmToken();
