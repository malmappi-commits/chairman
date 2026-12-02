import mongoose from "mongoose";

const achievementSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },

    category: {
      type: String,
      enum: ["Infrastructure", "Education", "Health", "Community Development"],
      required: true,
    },

    description: {
      type: String,
      required: true,
      trim: true,
    },
    image: {
      type: String,
      required: true,
    },

    year: {
      type: Number,
      required: true,
    },

    status: {
      type: String,
      enum: ["Published", "Draft"],
      default: "Draft",
    },
  },
  { timestamps: true },
);

const Achievement = mongoose.model("Achievement", achievementSchema);

export default Achievement;
