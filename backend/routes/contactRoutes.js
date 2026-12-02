import express from "express";

import {
  createMessage,
  getMessages,
  markMessageRead,
  deleteMessage,
} from "../controller/contactController.js";

import confirmAdmin, { authorizeAdmin } from "../middleware/authMiddleware.js";

const contactRouter = express.Router();

// Public route: submit a message
contactRouter.post("/send", createMessage);

// Admin routes
contactRouter.get("/get", confirmAdmin, authorizeAdmin, getMessages);

contactRouter.patch("/read/:id", confirmAdmin, authorizeAdmin, markMessageRead);

contactRouter.delete(
  "/delete/:id",
  confirmAdmin,
  authorizeAdmin,
  deleteMessage,
);

export default contactRouter;
