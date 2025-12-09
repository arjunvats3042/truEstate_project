import "dotenv/config";
import express from "express";
import cors from "cors";
import {pool} from "./utils/db.js";

const app = express();
app.use(cors());
app.use(express.json());

app.get("/health", async (req, res) => {
  try {
    const result = await pool.query("SELECT 1 as ok");
    if (result.rowCount) return res.json({ok: true, db: true});
    return res.status(500).json({ok: true, db: false});
  } catch (err) {
    return res.status(500).json({ok: true, db: false, error: err.message});
  }
});

app.get("/", (req, res) => res.send("TruEstate Backend (ESM)"));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Backend running on port ${PORT}`);
});
