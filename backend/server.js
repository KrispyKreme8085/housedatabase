import "dotenv/config";
import express from "express";
import cors from "cors";
import { createClient } from "@supabase/supabase-js";

const supabase = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_ANON_KEY
);

const app = express();
app.use(cors());
app.use(express.json());

// GET /seasons
app.get("/seasons", async (req, res) => {
  const { data, error } = await supabase
    .from("Seasons")
    .select("*")
    .order("id");

  if (error) return res.status(500).json({ error: error.message });
  res.json(data);
});

// GET /episodes
app.get("/episodes", async (req, res) => {
  const { data, error } = await supabase
    .from("Episodes")
    .select("*")
    .order("id");

  if (error) return res.status(500).json({ error: error.message });
  res.json(data);
});

// GET /episode/:id  e.g. /episode/01.1
app.get("/episode/:id", async (req, res) => {
  const { data, error } = await supabase
    .from("Episodes")
    .select("*")
    .eq("id", req.params.id)
    .single();

  if (error) return res.status(404).json({ error: "Episode not found" });
  res.json(data);
});

const PORT = process.env.PORT || 3005;
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));