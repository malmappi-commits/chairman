const token = localStorage.getItem("adminToken");

if (!token) {
  window.location.href = "admin-login.html";
} else {
  try {
    const response = await fetch(
      "https://chairman-backend.onrender.com/api/auth/me",
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      },
    );

    if (!response.ok) {
      localStorage.removeItem("adminToken");
      window.location.href = "admin-login.html";
    }
  } catch (error) {
    console.error("Authentication check failed:", error);
    window.location.href = "admin-login.html";
  }
}
