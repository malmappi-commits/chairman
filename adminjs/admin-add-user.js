const userForm = document.querySelector(".user-form");

userForm.addEventListener("submit", async (event) => {
  event.preventDefault();

  const name = document.getElementById("admin-name").value.trim();
  const email = document.getElementById("admin-email").value.trim();
  const password = document.getElementById("admin-password").value;
  const confirmPassword = document.getElementById("confirm-password").value;
  const role = document.getElementById("admin-role").value;
  const isActive = document.getElementById("account-status").value === "true";

  if (password !== confirmPassword) {
    alert("Passwords do not match.");
    return;
  }

  if (password.length < 8) {
    alert("Password must contain at least 8 characters.");
    return;
  }

  try {
    const response = await fetch(
      "https://chairman-backend.onrender.com/api/auth/register",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${localStorage.getItem("adminToken")}`,
        },
        body: JSON.stringify({
          name,
          email,
          password,
          role,
          isActive,
        }),
      },
    );

    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.message || "Could not create administrator");
    }

    alert("Administrator created successfully!");
    userForm.reset();
    window.location.href = "admin-users.html";
  } catch (error) {
    console.error("Create administrator error:", error);
    alert(error.message);
  }
});
