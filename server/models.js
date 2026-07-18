import mongoose from "mongoose";

const projectSchema = new mongoose.Schema({
  title: String,
  tagline: String,
  description: String,
  link: String,
  emoji: String,
  order: Number
});

const postSchema = new mongoose.Schema({
  title: String,
  platform: String,
  link: String,
  order: Number
});

const awardSchema = new mongoose.Schema({
  title: String,
  project: String,
  date: String,
  kind: String,
  description: String,
  link: String,
  order: Number
});

const faqSchema = new mongoose.Schema({
  question: String,
  answer: String,
  order: Number
});

export const Project = mongoose.model("Project", projectSchema);
export const Post = mongoose.model("Post", postSchema);
export const Award = mongoose.model("Award", awardSchema);
export const Faq = mongoose.model("Faq", faqSchema);
