import mongoose from "mongoose";

const artworkSchema = new mongoose.Schema({
  room: { type: String, enum: ["bunnies", "kitties", "garden"], index: true },
  title: String,
  caption: String,
  scene: String,
  order: Number
});

export const Artwork = mongoose.model("Artwork", artworkSchema);
