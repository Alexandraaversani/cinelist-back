import express from "express";
import MovieController from "../controllers/movieController.js";

const yearsRouter = express.Router();
yearsRouter.get("/", (req, res) => MovieController.years(req, res));
export default yearsRouter;
