import express from "express";

// Importar todas as rotas
import authRouter from "./auth.routes.js";
import movieRouter from "./movie.routes.js";
import favoriteRouter from "./favorite.routes.js";
import genresRouter from "./genres.routes.js";
import yearsRouter from "./years.routes.js";
import meRouter from "./me.routes.js";

const router = express.Router();

// Rotas públicas
router.use("/auth", authRouter);
router.use("/movies", movieRouter);
router.use("/genres", genresRouter);
router.use("/years", yearsRouter);

// Rotas protegidas
router.use("/favorites", favoriteRouter);
router.use("/me", meRouter);

export default router;