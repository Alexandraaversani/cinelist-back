import express from "express";
import { config } from "dotenv";
import cors from "cors"; // Importa o middleware CORS

import router from "./routes/index.routes.js";

config(); // Carrega variáveis de ambiente do arquivo .env
const port = process.env.PORT || 3001; // Define a porta do servidor

// Inicializa o Express
const app = express();
app.use(cors({
  origin: (process.env.FRONTEND_ORIGIN || "http://localhost:3000").split(",").map(s=>s.trim()),
  credentials: true,
}));

app.use(express.json()); // Parse de JSON

app.use("/", router)


// Iniciar o servidor
app.listen(port, () => {
  console.log(`Servidor rodando na porta ${port}`);
});
