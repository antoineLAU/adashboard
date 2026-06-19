// index.js
import "dotenv/config";
import express from "express";
import cors from "cors"; // ✅ import ajouté
import themesRouter from "./router/theme.route.js";
import skillsRouter from "./router/skills.route.js";

const app = express();
const port = process.env.PORT || 3000;

app.use(cors({ origin: 'http://localhost:5173' })); // ✅ port de React
app.use(express.json());

app.get('/', (req, res) => {
  res.json({ message: 'Hello depuis Express !' });
});

app.use("/themes", themesRouter);
app.use("/skills", skillsRouter);

app.listen(port, () => {
  console.log(`API sur http://localhost:${port}`);
}); // ✅ un seul app.listen