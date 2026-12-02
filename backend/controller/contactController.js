import Contact from "../models/contact.js";

// Submit a contact message
export async function createMessage(req, res) {
  try {
    const message = await Contact.create(req.body);

    return res.status(201).json({
      message: "Your message has been submitted successfully",
      contact: message,
    });
  } catch (error) {
    console.error("Contact submission error:", error);
    return res.status(500).json({
      message: error.message,
    });
  }
}

// Get all contact messages
export async function getMessages(req, res) {
  try {
    const messages = await Contact.find().sort({ createdAt: -1 });

    return res.status(200).json({ messages });
  } catch (error) {
    console.error("Get messages error:", error);
    return res.status(500).json({
      message: error.message,
    });
  }
}

// Mark a message as read
export async function markMessageRead(req, res) {
  try {
    const message = await Contact.findByIdAndUpdate(
      req.params.id,
      { status: "Read" },
      { returnDocument: "after" },
    );

    if (!message) {
      return res.status(404).json({ message: "Message not found" });
    }

    return res.status(200).json({
      message: "Message marked as read",
      contact: message,
    });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
}

// Delete a message
export async function deleteMessage(req, res) {
  try {
    const message = await Contact.findByIdAndDelete(req.params.id);

    if (!message) {
      return res.status(404).json({ message: "Message not found" });
    }

    return res.status(200).json({
      message: "Message deleted successfully",
    });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
}
