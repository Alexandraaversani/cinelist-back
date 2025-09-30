import FavoriteModel from "../models/favoriteModel.js";
import prisma from "../../prisma/prisma.js";

class FavoriteController {
  async list(req, res) {
    try {
      const items = await FavoriteModel.listByUser(req.userId);
      return res.status(200).json({ items });
    } catch (err) {
      console.error("Erro ao listar favoritos:", err);
      return res.status(500).json({ message: "Erro ao listar favoritos" });
    }
  }

  async add(req, res) {
    try {
      const { movieId } = req.body;
      if (!movieId) return res.status(400).json({ message: "movieId é obrigatório" });
      
      // Verificar se o filme existe antes de adicionar aos favoritos
      const movie = await prisma.movie.findUnique({ where: { id: Number(movieId) } });
      if (!movie) return res.status(404).json({ message: "Filme não encontrado" });
      
      await FavoriteModel.add(req.userId, movieId);
      return res.status(201).json({ ok: true });
    } catch (err) {
      console.error("Erro ao adicionar favorito:", err);
      return res.status(500).json({ message: "Erro ao adicionar favorito" });
    }
  }

  async remove(req, res) {
    try {
      const { movieId } = req.params;
      
      // Verificar se o favorito existe antes de tentar remover
      const favorite = await prisma.favorite.findUnique({
        where: { userId_movieId: { userId: req.userId, movieId: Number(movieId) } }
      });
      if (!favorite) return res.status(404).json({ message: "Favorito não encontrado" });
      
      await FavoriteModel.remove(req.userId, movieId);
      return res.status(200).json({ ok: true });
    } catch (err) {
      console.error("Erro ao remover favorito:", err);
      return res.status(500).json({ message: "Erro ao remover favorito" });
    }
  }
}

export default new FavoriteController();
