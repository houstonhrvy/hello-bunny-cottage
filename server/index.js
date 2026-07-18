import express from "express";
import cors from "cors";
import mongoose from "mongoose";
import dotenv from "dotenv";
import { Artwork } from "./models.js";
import { artworks } from "./seedData.js";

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
    console.log("Connected to MongoDB");

    if ((await Artwork.countDocuments()) === 0) {
      await Artwork.insertMany(artworks);
      console.log("Seeded database with starter artworks");
    }
  } catch {
    console.log("MongoDB not available — serving in-memory seed data instead");
  }
}

const rooms = ["bunnies", "kitties", "garden"];

for (const room of rooms) {
  app.get(`/api/${room}`, async (_req, res) => {
    if (dbReady) {
      try {
        const docs = await Artwork.find({ room }).sort({ order: 1 });
        return res.json(docs);
      } catch {
        // fall through to seed data
      }
    }
    res.json(artworks.filter((a) => a.room === room));
  });
}

app.get("/api/health", (_req, res) =>
  res.json({ status: "ok", db: dbReady ? "connected" : "seed-fallback" })
);

connectDb().finally(() => {
  app.listen(PORT, () =>
    console.log(`Hello Bunny Cottage API running at http://localhost:${PORT}`)
  );
});
