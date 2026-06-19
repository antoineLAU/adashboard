import { pool } from "../db/client.js";

export async function getAllSkills(req, res) {
  try {
    const result = await pool.query("SELECT * FROM skills ORDER BY id");
    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Erreur serveur" });
  }
}

export async function getSkillById(req, res) {
  try {
    const { id } = req.params;
    const result = await pool.query("SELECT * FROM skills WHERE id = $1", [id]);

    if (result.rowCount === 0) {
      return res.status(404).json({ error: "Compétence introuvable" });
    }

    res.json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Erreur serveur" });
  }
}

export async function createSkill(req, res) {
  try {
    const { label, done, theme_id } = req.body;

    if (!label || typeof label !== "string") {
      return res.status(400).json({ error: "Le champ label est requis (string)" });
    }

    const result = await pool.query(
      "INSERT INTO skills (label, done, theme_id) VALUES ($1, $2, $3) RETURNING *",
      [label, done ?? false, theme_id]
    );

    res.status(201).json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Erreur serveur" });
  }
}

export async function updateSkill(req, res) {
  try {
    const { id } = req.params;
    const { label, done, theme_id } = req.body;

    if (!label || typeof label !== "string") {
      return res.status(400).json({ error: "Le champ label est requis (string)" });
    }

    const result = await pool.query(
      "UPDATE skills SET label = $1, done = $2, theme_id = $3 WHERE id = $4 RETURNING *",
      [label, done, theme_id, id]
    );

    if (result.rowCount === 0) {
      return res.status(404).json({ error: "Compétence introuvable" });
    }

    res.json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Erreur serveur" });
  }
}

export async function deleteSkill(req, res) {
  try {
    const { id } = req.params;
    const result = await pool.query("DELETE FROM skills WHERE id = $1", [id]);

    if (result.rowCount === 0) {
      return res.status(404).json({ error: "Compétence introuvable" });
    }

    res.status(204).send();
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Erreur serveur" });
  }
}
