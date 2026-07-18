import express from "express";
import cors from "cors";
import mongoose from "mongoose";
import dotenv from "dotenv";
import { Project, Post, Award, Faq } from "./models.js";
import * as seed from "./seedData.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;
const MONGODB_URI =
  process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/hello-bunny-cottage";

app.use(cors());
app.use(express.json());

// Kapag walang MongoDB na tumatakbo, seed data pa rin ang isineserve
// para gumagana ang site kahit walang database.
let dbReady = false;

async function connectDb() {
  try {
    await mongoose.connect(MONGODB_URI, { serverSelectionTimeoutMS: 3000 });
    dbReady = true;
    console.log("🌷 Connected to MongoDB");

    if ((await Project.countDocuments()) === 0) {
      await Project.insertMany(seed.projects);
      await Post.insertMany(seed.posts);
      await Award.insertMany(seed.awards);
      await Faq.insertMany(seed.faqs);
      console.log("🐰 Seeded database with starter content");
    }
  } catch {
    console.log("🍓 MongoDB not available — serving in-memory seed data instead");
  }
}

function collectionRoute(path, Model, fallback) {
  app.get(path, async (_req, res) => {
    if (dbReady) {
      try {
        const docs = await Model.find().sort({ order: 1 });
        return res.json(docs);
      } catch {
        // fall through to seed data
      }
    }
    res.json(fallback);
  });
}

collectionRoute("/api/projects", Project, seed.projects);
collectionRoute("/api/posts", Post, seed.posts);
collectionRoute("/api/awards", Award, seed.awards);
collectionRoute("/api/faqs", Faq, seed.faqs);

app.get("/api/health", (_req, res) =>
  res.json({ status: "ok", db: dbReady ? "connected" : "seed-fallback" })
);

connectDb().finally(() => {
  app.listen(PORT, () =>
    console.log(`🎀 Hello Bunny Cottage API running at http://localhost:${PORT}`)
  );
});
