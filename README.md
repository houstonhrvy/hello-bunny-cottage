# 🐰🎀 Hello Bunny Cottage

A cozy, cartoonish **cottage core** portfolio website built with the **MERN stack**
(MongoDB · Express · React · Node). Pink, soft, and sprinkled with bunnies, bows,
strawberries, and a kawaii kitty. 🌷

The layout follows a single-page portfolio format: Hero → About → Projects →
Cottage Diary (content/posts) → Awards → FAQ → Footer. All text is **lorem ipsum**
placeholder content for now — palitan na lang kapag ready na ang totoong content!

## 🧺 Project structure

```
├── client/   # React (Vite) frontend — the pretty part 🎀
└── server/   # Express + MongoDB API — serves projects, posts, awards, FAQs
```

## 🍓 Getting started

```bash
# 1. Install everything
npm install
npm run install-all

# 2. Run both client + server
npm run dev
```

- Client: http://localhost:5173
- API: http://localhost:5000/api/health

### 🫖 MongoDB (optional!)

The server tries to connect to `mongodb://127.0.0.1:27017/hello-bunny-cottage`
(or `MONGODB_URI` from a `.env` file in `server/`). On first connect it seeds the
database with starter content.

**No MongoDB installed?** No worries — the API automatically falls back to
in-memory seed data, and the client even has its own bundled fallback, so the
site always renders. 🐇

## ✏️ Customizing

- Content (projects, posts, awards, FAQs): edit `server/seedData.js` and
  `client/src/fallbackData.js`
- Colors: CSS variables at the top of `client/src/index.css`
- Cute SVG mascots & decorations: `client/src/components/Decor.jsx`
- Replace the bunny in the About portrait frame with a real photo anytime ♡

---

made with 🩷 in a little pink cottage
