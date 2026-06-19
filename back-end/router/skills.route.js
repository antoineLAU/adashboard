import express from "express";
// → On importe Express pour créer un router.
import {  getAllSkills, getSkillById, createSkill, updateSkill, deleteSkill} from "../controllers/skills.controller.js";
// → On importe toutes les fonctions du contrôleur des skills.

const router = express.Router();
// → On crée un router Express pour regrouper les routes liées aux skills.

// ============================================================================
// 🟩 Définition des routes CRUD
// ============================================================================

router.get("/", getAllSkills);
// → Route GET /skills → récupère toutes les compétences.

router.get("/:id", getSkillById);
// → Route GET /skills/:id → récupère une compétence précise.

router.post("/", createSkill);
// → Route POST /skills → crée une nouvelle compétence.

router.put("/:id", updateSkill);
// → Route PUT /skills/:id → modifie une compétence existante.

router.delete("/:id", deleteSkill);
// → Route DELETE /skills/:id → supprime une compétence.

export default router;
// → On exporte le router pour l’utiliser dans app.js.
