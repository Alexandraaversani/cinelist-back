import express from "express";
import MeController from "../controllers/meController.js";
import authMiddleware from "../middleware/authMiddleware.js";

const meRouter = express.Router();
meRouter.get("/", authMiddleware, (req, res) => MeController.getMe(req, res));
export default meRouter;
