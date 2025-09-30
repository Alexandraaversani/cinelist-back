import express from "express";
import FavoriteController from "../controllers/favoriteController.js";
import authMiddleware from "../middleware/authMiddleware.js";

const favoriteRouter = express.Router();

favoriteRouter.use(authMiddleware);
favoriteRouter.get("/", (req, res) => FavoriteController.list(req, res));
favoriteRouter.post("/", (req, res) => FavoriteController.add(req, res));
favoriteRouter.delete("/:movieId", (req, res) => FavoriteController.remove(req, res));

export default favoriteRouter;
