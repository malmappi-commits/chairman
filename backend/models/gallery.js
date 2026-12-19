import mongoose from "mongoose";
const gallerySchema = mongoose.Schema(
  {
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
    title: {
      type: String,
      required: true,
    },
    category: {
      type: String,
      required: true,
      enum: ["Official Events", "Meetings", "Community Activities", "Projects"],
    },
    description: {
      type: String,
      required: true,
    },
    date: {
      type: Date,
      default: Date.now,
    },
  },
  { timestamps: true },
);
const Gallery = mongoose.model("Gallery", gallerySchema);
export default Gallery;
