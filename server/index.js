require("dotenv").config();
const express = require("express");
const cors = require("cors");
const jwt = require("jsonwebtoken");
const pool = require("./db");
const { requireAuth } = require("./auth");

const app = express();
const allowedOrigins = (process.env.CORS_ORIGIN || "").split(",").map((s) => s.trim());

app.use(cors({ origin: allowedOrigins }));
app.use(express.json());

const LANGS = ["ar", "en", "de", "ru"];

function rowToProject(row) {
  return {
    id: row.id,
    image: row.image_url,
    link: row.link,
    title: {
      ar: row.title_ar,
      en: row.title_en,
      de: row.title_de,
      ru: row.title_ru,
    },
    des: {
      ar: row.des_ar,
      en: row.des_en,
      de: row.des_de,
      ru: row.des_ru,
    },
  };
}

function validateProjectBody(body) {
  if (!body.image || typeof body.image !== "string") return "image is required";
  if (!body.link || typeof body.link !== "string") return "link is required";
  if (!body.title || !body.des) return "title and des are required";
  for (const lang of LANGS) {
    if (!body.title[lang] || !body.title[lang].trim()) return `title.${lang} is required`;
    if (!body.des[lang] || !body.des[lang].trim()) return `des.${lang} is required`;
  }
  return null;
}

// Public: list projects
app.get("/api/projects", async (req, res) => {
  try {
    const [rows] = await pool.query(
      "SELECT * FROM projects ORDER BY sort_order ASC, id ASC"
    );
    res.json(rows.map(rowToProject));
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to load projects" });
  }
});

// Admin login
app.post("/api/admin/login", (req, res) => {
  const { password } = req.body || {};
  if (!password || password !== process.env.ADMIN_PASSWORD) {
    return res.status(401).json({ error: "Incorrect password" });
  }
  const token = jwt.sign({ role: "admin" }, process.env.JWT_SECRET, {
    expiresIn: "12h",
  });
  res.json({ token });
});

// Create project
app.post("/api/projects", requireAuth, async (req, res) => {
  const error = validateProjectBody(req.body);
  if (error) return res.status(400).json({ error });

  const { image, link, title, des } = req.body;
  try {
    const [result] = await pool.query(
      `INSERT INTO projects
        (image_url, link, title_ar, title_en, title_de, title_ru, des_ar, des_en, des_de, des_ru)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [image, link, title.ar, title.en, title.de, title.ru, des.ar, des.en, des.de, des.ru]
    );
    const [rows] = await pool.query("SELECT * FROM projects WHERE id = ?", [result.insertId]);
    res.status(201).json(rowToProject(rows[0]));
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to create project" });
  }
});

// Update project
app.put("/api/projects/:id", requireAuth, async (req, res) => {
  const error = validateProjectBody(req.body);
  if (error) return res.status(400).json({ error });

  const { image, link, title, des } = req.body;
  try {
    const [result] = await pool.query(
      `UPDATE projects SET
        image_url = ?, link = ?,
        title_ar = ?, title_en = ?, title_de = ?, title_ru = ?,
        des_ar = ?, des_en = ?, des_de = ?, des_ru = ?
       WHERE id = ?`,
      [image, link, title.ar, title.en, title.de, title.ru, des.ar, des.en, des.de, des.ru, req.params.id]
    );
    if (result.affectedRows === 0) {
      return res.status(404).json({ error: "Project not found" });
    }
    const [rows] = await pool.query("SELECT * FROM projects WHERE id = ?", [req.params.id]);
    res.json(rowToProject(rows[0]));
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to update project" });
  }
});

// Delete project
app.delete("/api/projects/:id", requireAuth, async (req, res) => {
  try {
    const [result] = await pool.query("DELETE FROM projects WHERE id = ?", [req.params.id]);
    if (result.affectedRows === 0) {
      return res.status(404).json({ error: "Project not found" });
    }
    res.status(204).end();
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to delete project" });
  }
});

const port = process.env.PORT || 4000;
app.listen(port, () => {
  console.log(`API listening on http://localhost:${port}`);
});
