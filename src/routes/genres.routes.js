import express from "express";
import MovieController from "../controllers/movieController.js";
const genresRouter = express.Router();
genresRouter.get("/", (req, res) => MovieController.genres(req, res));
export default genresRouter;
