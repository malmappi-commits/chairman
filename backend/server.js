import express from "express";
import { connectDB } from "./configs/db.js";
import cors from "cors";
const app = express();
import router from "./routes/authRoutes.js";
import newsRouter from "./routes/newsRoutes.js";
import galleryRouter from "./routes/imageRoutes.js";
import achievementRouter from "./routes/achievementRoutes.js";
import contactRouter from "./routes/contactRoutes.js";
app.use(cors());
app.use(express.json());
const startServer = async () => {
  await connectDB();
  app.get("/", (req, res) => {
    res.json("chairmans office api is working");
  });
  app.use("/api/auth", router);
  app.use("/api/news", newsRouter);
  app.use("/api/gallery", galleryRouter);
  app.use("/api/achievements", achievementRouter);
  app.use("/api/contact", contactRouter);

  const PORT = process.env.PORT || 2000;

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`server is listening on port ${PORT}`);
  });
};
startServer();
