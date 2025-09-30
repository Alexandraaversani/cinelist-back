import express from "express";
import MovieController from "../controllers/movieController.js";

const movieRouter = express.Router();

movieRouter.get("/", (req, res) => MovieController.list(req, res));
movieRouter.get("/:id", (req, res) => MovieController.get(req, res));

export default movieRouter;
