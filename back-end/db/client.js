// db/client.js

// On importe le module officiel "pg" qui permet à Node.js de communiquer
// avec une base de données PostgreSQL. Ce module fournit plusieurs classes
// et outils, dont "Pool" et "Client". Ici, on utilise "Pool" pour gérer
// automatiquement un ensemble de connexions réutilisables.
import pg from "pg";

// On extrait la classe "Pool" depuis l'objet exporté par "pg".
// "Pool" représente un pool de connexions : un mécanisme qui ouvre
// plusieurs connexions à la base et les réutilise pour éviter d’en créer
// une nouvelle à chaque requête, ce qui améliore énormément les performances.
const { Pool } = pg;

// On crée et exporte une instance de Pool configurée avec les informations
// de connexion. Ces informations proviennent des variables d’environnement,
// ce qui est une bonne pratique :
// - Cela évite de mettre des mots de passe dans le code.
// - Cela permet de changer la configuration selon l’environnement
//   (développement, production, CI/CD, etc.) sans modifier le fichier.
//
// Chaque propriété correspond à un paramètre de connexion PostgreSQL :
// - host : l’adresse du serveur PostgreSQL (souvent "localhost" en local,
//          mais peut être un nom de domaine ou une IP en production).
// - port : le port sur lequel PostgreSQL écoute (par défaut 5432).
// - user : le nom d’utilisateur PostgreSQL utilisé pour se connecter.
// - password : le mot de passe associé à cet utilisateur.
// - database : le nom de la base de données à laquelle on veut accéder.
//
// Le pool va automatiquement :
// - ouvrir des connexions au besoin,
// - les garder ouvertes pour les réutiliser,
// - gérer les files d’attente si trop de requêtes arrivent,
// - fermer proprement les connexions quand le processus s’arrête.
//
// On exporte "pool" pour pouvoir l’utiliser dans le reste du projet,
// par exemple :
//   const result = await pool.query("SELECT * FROM users");
// Ce qui permet d’exécuter des requêtes SQL très simplement.
export const pool = new Pool({
  host: process.env.PGHOST,        // Adresse du serveur PostgreSQL
  port: process.env.PGPORT,        // Port d'écoute
  user: process.env.PGUSER,        // Nom d'utilisateur PostgreSQL
  password: process.env.PGPASSWORD,// Mot de passe de l'utilisateur
  database: process.env.PGDATABASE,// Nom de la base de données
});
