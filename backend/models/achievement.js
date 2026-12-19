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
      type: [String],
      required: true,
      validate: {
        validator: function (images) {
          return images.length >= 1 && images.length <= 4;
        },
        message: "Please upload between 1 and 4 images.",
      },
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
