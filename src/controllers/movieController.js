import MovieModel from "../models/movieModel.js";

class MovieController {
  async list(req, res) {
    try {
      const { q, genero, ano, page, pageSize } = req.query;
      const items = await MovieModel.findAll({ q, genero, ano, page, pageSize });
      // The frontend accepts either { items } or array. We'll return { items } for consistency.
      return res.status(200).json({ items });
    } catch (err) {
      console.error("Erro ao listar filmes:", err);
      return res.status(500).json({ message: "Erro ao listar filmes" });
    }
  }

  async get(req, res) {
    try {
      const { id } = req.params;
      const movie = await MovieModel.findById(id);
      if (!movie) return res.status(404).json({ message: "Filme não encontrado" });
      return res.status(200).json(movie);
    } catch (err) {
      console.error("Erro ao obter filme:", err);
      return res.status(500).json({ message: "Erro ao obter filme" });
    }
  }

  async genres(_req, res) {
    try {
      const genres = await MovieModel.allGenres();
      return res.status(200).json(genres);
    } catch (err) {
      console.error("Erro ao listar gêneros:", err);
      return res.status(500).json({ message: "Erro ao listar gêneros" });
    }
  }

  async years(_req, res) {
    try {
      const years = await MovieModel.allYears();
      return res.status(200).json(years);
    } catch (err) {
      console.error("Erro ao listar anos:", err);
      return res.status(500).json({ message: "Erro ao listar anos" });
    }
  }
}

export default new MovieController();
