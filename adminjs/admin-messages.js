const messageList = document.getElementById("message-list");
const totalMessages = document.getElementById("total-messages");
const unreadMessages = document.getElementById("unread-messages");

async function getMessages() {
  try {
    const response = await fetch(
      "https://chairman-backend.onrender.com/api/contact/get",
      {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("adminToken")}`,
        },
      },
    );

    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.message || "Could not load messages");
    }

    const messages = result.messages;

    totalMessages.textContent = messages.length;

    const unreadCount = messages.filter(
      (item) => item.status === "Unread",
    ).length;

    unreadMessages.textContent = `${unreadCount} unread messages`;

    displayMessages(messages);
  } catch (error) {
    console.error("Messages loading error:", error);
    messageList.innerHTML = "<p>Could not load messages.</p>";
  }
}

function displayMessages(messages) {
  messageList.innerHTML = "";

  if (messages.length === 0) {
    messageList.innerHTML = "<p>No messages received yet.</p>";
    return;
  }

  let content = "";

  messages.forEach((item) => {
    content += `
      <article class="message-card">
        <div class="message-details">
          <h3>${item.fullName}</h3>
          <p>${item.email}</p>
          <p>${item.subject}</p>
          <p>${item.message}</p>
          <span>${item.status}</span>
        </div>

        <div class="message-actions">
          ${
            item.status === "Unread"
              ? `<button data-read="${item._id}">Mark as Read</button>`
              : ""
          }

          <button data-delete="${item._id}">Delete</button>
        </div>
      </article>
    `;
  });

  messageList.innerHTML = content;
}

messageList.addEventListener("click", async (event) => {
  const readButton = event.target.closest("[data-read]");
  const deleteButton = event.target.closest("[data-delete]");

  if (readButton) {
    await updateMessageStatus(readButton.dataset.read);
  }

  if (deleteButton) {
    const confirmed = confirm("Are you sure you want to delete this message?");

    if (confirmed) {
      await deleteMessage(deleteButton.dataset.delete);
    }
  }
});

async function updateMessageStatus(id) {
  try {
    const response = await fetch(
      `https://chairman-backend.onrender.com/api/contact/read/${id}`,
      {
        method: "PATCH",
        headers: {
          Authorization: `Bearer ${localStorage.getItem("adminToken")}`,
        },
      },
    );

    const result = await response.json();

    if (!response.ok) throw new Error(result.message);

    getMessages();
  } catch (error) {
    alert(error.message);
  }
}

async function deleteMessage(id) {
  try {
    const response = await fetch(
      `https://chairman-backend.onrender.com/api/contact/delete/${id}`,
      {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${localStorage.getItem("adminToken")}`,
        },
      },
    );

    const result = await response.json();

    if (!response.ok) throw new Error(result.message);

    getMessages();
  } catch (error) {
    alert(error.message);
  }
}

getMessages();
