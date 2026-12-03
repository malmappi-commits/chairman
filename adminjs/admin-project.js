const token = localStorage.getItem("adminToken");

if (!token) {
  window.location.href = "admin-login.html";
} else {
  try {
    const response = await fetch("http://localhost:2000/api/auth/me", {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    if (!response.ok) {
      localStorage.removeItem("adminToken");
      window.location.href = "admin-login.html";
    }
  } catch (error) {
    console.error("Authentication check failed:", error);
    window.location.href = "admin-login.html";
  }
}
