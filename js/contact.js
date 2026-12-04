const contactForm = document.querySelector(".chairman-contact-form");
const formError = document.querySelector(".form-error");

contactForm.addEventListener("submit", async (event) => {
  event.preventDefault();

  formError.textContent = "";

  const formData = new FormData(contactForm);

  const contactInfo = Object.fromEntries(formData.entries());

  try {
    const response = await fetch(
      "https://chairman-backend.onrender.com/api/contact/send",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(contactInfo),
      },
    );

    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.message || "Could not submit your message");
    }

    alert("Your message has been submitted successfully!");

    contactForm.reset();
  } catch (error) {
    console.error("Contact form error:", error);
    formError.textContent =
      error.message || "Something went wrong. Please try again.";
  }
});
