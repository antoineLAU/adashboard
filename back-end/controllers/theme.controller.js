import { pool } from "../db/client.js";
// → On importe le "pool" de connexions PostgreSQL, qui permet d'exécuter des requêtes SQL.
//   Le pool gère automatiquement plusieurs connexions réutilisables pour de meilleures performances.



export async function getAllThemes(req, res) {
// → Déclare une fonction asynchrone qui gère la route GET /themes.
//   Elle reçoit l'objet req (requête HTTP) et res (réponse HTTP).

  try {
    const result = await pool.query("SELECT * FROM themes ORDER BY id");
    // → Exécute une requête SQL pour récupérer toutes les lignes de la table "themes".
    //   "ORDER BY id" trie les résultats par identifiant croissant.
    //   result.rows contient un tableau d'objets représentant les thèmes.

    res.json(result.rows);
    // → Envoie les données au client au format JSON.

  } catch (err) {
    console.error(err);
    // → Affiche l'erreur dans la console pour aider au debug.

    res.status(500).json({ error: "Erreur serveur" });
    // → Renvoie une erreur HTTP 500 si quelque chose se passe mal.
  }
}



export async function getThemeById(req, res) {
// → Fonction qui gère la route GET /themes/:id.
//   Elle récupère un thème précis grâce à son identifiant.

  try {
    const { id } = req.params;
    // → Récupère l'id passé dans l'URL (ex : /themes/3 → id = "3").

    const result = await pool.query("SELECT * FROM themes WHERE id = $1", [id]);
    // → Exécute une requête SQL paramétrée.
    //   $1 est un placeholder sécurisé pour éviter les injections SQL.
    //   [id] est le tableau des valeurs à injecter dans la requête.

    if (result.rowCount === 0) {
      // → Si aucune ligne n'est trouvée, rowCount vaut 0.

      return res.status(404).json({ error: "Thème introuvable" });
      // → Renvoie une erreur 404 si l'id ne correspond à aucun thème.
    }

    res.json(result.rows[0]);
    // → Renvoie le thème trouvé (une seule ligne).

  } catch (err) {
    console.error(err);
    // → Affiche l'erreur dans la console.

    res.status(500).json({ error: "Erreur serveur" });
    // → Renvoie une erreur 500 en cas de problème.
  }
}



export async function createTheme(req, res) {
// → Fonction qui gère la route POST /themes.
//   Elle permet de créer un nouveau thème.

  try {
    const { name } = req.body;
    // → Récupère la propriété "name" envoyée dans le corps de la requête JSON.

    if (!name || typeof name !== "string") {
      // → Vérifie que "name" existe et est bien une chaîne de caractères.

      return res.status(400).json({ error: "Le champ name est requis (string)" });
      // → Renvoie une erreur 400 si la validation échoue.
    }

    const result = await pool.query(
      "INSERT INTO themes (name) VALUES ($1) RETURNING *",
      [name]
    );
    // → Insère un nouveau thème dans la table.
    //   RETURNING * permet de récupérer immédiatement la ligne créée.

    res.status(201).json(result.rows[0]);
    // → Renvoie la ressource créée avec le code HTTP 201 (Created).

  } catch (err) {
    console.error(err);
    // → Affiche l'erreur dans la console.

    res.status(500).json({ error: "Erreur serveur" });
    // → Renvoie une erreur 500 en cas de problème.
  }
}



export async function updateTheme(req, res) {
// → Fonction qui gère la route PUT /themes/:id.
//   Elle permet de modifier un thème existant.

  try {
    const { id } = req.params;
    // → Récupère l'id du thème à modifier.

    const { name } = req.body;
    // → Récupère le nouveau nom envoyé dans le corps de la requête.

    if (!name || typeof name !== "string") {
      // → Vérifie que "name" est valide.

      return res.status(400).json({ error: "Le champ name est requis (string)" });
      // → Renvoie une erreur 400 si la validation échoue.
    }

    const result = await pool.query(
      "UPDATE themes SET name = $1 WHERE id = $2 RETURNING *",
      [name, id]
    );
    // → Met à jour le thème correspondant à l'id.
    //   RETURNING * permet de savoir si une ligne a été modifiée.

    if (result.rowCount === 0) {
      // → Si aucune ligne n'a été modifiée, l'id n'existe pas.

      return res.status(404).json({ error: "Thème introuvable" });
      // → Renvoie une erreur 404.
    }

    res.json(result.rows[0]);
    // → Renvoie le thème mis à jour.

  } catch (err) {
    console.error(err);
    // → Affiche l'erreur dans la console.

    res.status(500).json({ error: "Erreur serveur" });
    // → Renvoie une erreur 500.
  }
}



export async function deleteTheme(req, res) {
// → Fonction qui gère la route DELETE /themes/:id.
//   Elle permet de supprimer un thème.

  try {
    const { id } = req.params;
    // → Récupère l'id du thème à supprimer.

    const result = await pool.query("DELETE FROM themes WHERE id = $1", [id]);
    // → Exécute la suppression dans la base de données.

    if (result.rowCount === 0) {
      // → Si aucune ligne supprimée, l'id n'existe pas.

      return res.status(404).json({ error: "Thème introuvable" });
      // → Renvoie une erreur 404.
    }

    res.status(204).send();
    // → Renvoie un statut 204 (No Content) : suppression réussie, rien à renvoyer.

  } catch (err) {
    console.error(err);
    // → Affiche l'erreur dans la console.

    res.status(500).json({ error: "Erreur serveur" });
    // → Renvoie une erreur 500.
  }
}
