import express from "express";
import { pool } from "./db/index.js";

const app = express();

app.use(express.urlencoded({ extended: true }));

app.set("view engine", "ejs");
app.set("views", "./views");

app.use(express.static("public"));


app.get("/", async (req, res) => {
  const result = await pool.query(`
    SELECT p.*, c.name AS company
    FROM plugins p
    JOIN companies c ON p.company_id = c.id
    ORDER BY RANDOM()
    LIMIT 4
  `);

  res.render("index", { featured: result.rows });
});


app.get("/browse", async (req, res) => {
  const userId = 1;

  const pluginsResult = await pool.query(`
    SELECT p.*, c.name AS company
    FROM plugins p
    JOIN companies c ON p.company_id = c.id
    ORDER BY p.name
  `);

  const bookmarksResult = await pool.query(
    `
    SELECT plugin_id
    FROM bookmarks
    WHERE user_id = $1
    `,
    [userId]
  );

  const bookmarkedIds = bookmarksResult.rows.map(r => r.plugin_id);

  res.render("browse", {
    plugins: pluginsResult.rows,
    bookmarkedIds
  });
});




app.get("/bookmarks", async (req, res) => {
  const userId = 1;

  const result = await pool.query(
    `
    SELECT p.*, c.name AS company
    FROM bookmarks b
    JOIN plugins p ON b.plugin_id = p.id
    JOIN companies c ON p.company_id = c.id
    WHERE b.user_id = $1
    `,
    [userId]
  );

  res.render("bookmarks", { plugins: result.rows });
});


app.post("/bookmarks/:pluginId", async (req, res) => {
  const userId = 1;
  const pluginId = req.params.pluginId;

  console.log("BOOKMARK ATTEMPT", { userId, pluginId });

  try {
    const result = await pool.query(
      `
      INSERT INTO bookmarks (user_id, plugin_id)
      VALUES ($1, $2)
      RETURNING *
      `,
      [userId, pluginId]
    );

    console.log("BOOKMARK SAVED:", result.rows[0]);
  } catch (err) {
    console.error("BOOKMARK ERROR:", err.message);
  }

  res.redirect("/browse");
});



app.get("/plugins/new", async (req, res) => {
  const result = await pool.query("SELECT id, name FROM companies ORDER BY name");
  res.render("new-plugin", { companies: result.rows });
});



app.post("/plugins", async (req, res) => {
  const { name, company_id, category, price, image_url } = req.body;

  await pool.query(
    `
    INSERT INTO plugins (name, company_id, category, price, image_url)
    VALUES ($1, $2, $3, $4, $5)
    `,
    [name, company_id, category, price, image_url]
  );

  res.redirect("/browse");
});

app.post("/plugins/:id/delete", async (req, res) => {
  await pool.query(
    "DELETE FROM plugins WHERE id = $1",
    [req.params.id]
  );
  res.redirect("/browse");
});

app.get("/plugins/:id/edit", async (req, res) => {
  const result = await pool.query(
    "SELECT * FROM plugins WHERE id = $1",
    [req.params.id]
  );
  res.render("edit-plugin", { plugin: result.rows[0] });
});


app.post("/plugins/:id/edit", async (req, res) => {
  const { name, category, price } = req.body;

  await pool.query(
    `
    UPDATE plugins
    SET name = $1, category = $2, price = $3
    WHERE id = $4
    `,
    [name, category, price, req.params.id]
  );

  res.redirect("/browse");
});




app.listen(3001, () => {
  console.log("Server running on port 3001");
});
