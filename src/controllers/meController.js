import UserModel from "../models/userModel.js";

class MeController {
  async getMe(req, res) {
    try {
      const userId = req.userId;
      if (!userId) return res.status(401).json({ message: "Não autenticado" });

      const user = await UserModel.findById(userId);
      if (!user) return res.status(401).json({ message: "Usuário não encontrado" });

      return res.status(200).json({ id: user.id, name: user.name, email: user.email });
    } catch (err) {
      console.error("Erro em /me:", err);
      return res.status(500).json({ message: "Erro ao obter usuário" });
    }
  }
}

export default new MeController();
