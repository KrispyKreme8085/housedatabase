// import express from "express";
// import bodyParser from "body-parser";
// import mysql from "mysql2";
// import cors from "cors";

// // Run:
// // node server.js

// const app = express();
// app.use(cors());
// app.use(bodyParser.json());

// const db = mysql.createConnection({
//   host: "localhost",
//   user: "web",
//   password: "AGoodPassword",
//   database: "HouseMDEpisodes",
// });

// db.connect((err) => {
//   if (err) {
//     console.error("MySQL connection failed:", err);
//     return;
//   }
//   console.log("Connected to MySQL database");
// });


// // GET all episodes
// app.get("/episodes", (req, res) => {
//   const sql = `
//     SELECT id, name, directors, diagnosis, zeberaFactor, description, airDate
//     FROM Episodes
//     ORDER BY id
//   `;
//   db.query(sql, (err, results) => {
//     if (err) return res.status(500).json({ error: err.message });
//     res.json(results);
//   });
// });

// // GET one episode by ID
// app.get("/episodes/:id", (req, res) => {
//   const { id } = req.params;
//   const sql = `
//     SELECT id, name, directors, diagnosis, zeberaFactor, description, airDate
//     FROM Episodes
//     WHERE id = ?
//   `;
//   db.query(sql, [id], (err, results) => {
//     if (err) return res.status(500).json({ error: err.message });
//     if (results.length === 0) return res.status(404).json({ error: "Episode not found" });
//     res.json(results[0]);
//   });
// });

// // GET all seasons
// app.get("/seasons", (req, res) => {
//   const sql = `
//     SELECT id, name, imageURL, releaseDate, description
//     FROM Seasons
//     ORDER BY id
//   `;
//   db.query(sql, (err, results) => {
//     if (err) return res.status(500).json({ error: err.message });
//     res.json(results);
//   });
// });

// const PORT = 3005; 
// app.listen(PORT, () => console.log(`Express server running on http://localhost:${PORT}`));


