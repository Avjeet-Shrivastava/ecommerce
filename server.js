const express = require("express");
const cors = require("cors");
const db = require("./db");

const app = express();
app.use(cors());
app.use(express.json());

// GET all categories
app.get("/categories", (req, res) => {
  db.query("SELECT * FROM categories", (err, result) => {
    if (err) {
      console.error(err);
      return res.status(500).send(err);
    }
    res.json(result);
  });
});

// CREATE category
app.post("/categories", (req, res) => {
  const { category_name, description } = req.body;

  db.query(
    "INSERT INTO categories (category_name, description) VALUES (?, ?)",
    [category_name, description],
    (err) => {
      if (err) {
        console.error(err);
        return res.status(500).send(err);
      }
      res.json({ message: "Category created" });
    }
  );
});

// UPDATE category
app.put("/categories/:id", (req, res) => {
  const { category_name, description } = req.body;

  db.query(
    "UPDATE categories SET category_name=?, description=? WHERE category_id=?",
    [category_name, description, req.params.id],
    (err) => {
      if (err) return res.status(500).send(err);
      res.json({ message: "Category updated" });
    }
  );
});

// DEACTIVATE
app.put("/categories/deactivate/:id", (req, res) => {
  db.query(
    "UPDATE categories SET status=false WHERE category_id=?",
    [req.params.id],
    () => res.json({ message: "Category deactivated" })
  );
});

// ACTIVATE
app.put("/categories/activate/:id", (req, res) => {
  db.query(
    "UPDATE categories SET status=true WHERE category_id=?",
    [req.params.id],
    () => res.json({ message: "Category activated" })
  );
});

app.listen(5000, () => {
  console.log("Server running on http://localhost:5000");
});
