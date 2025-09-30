import prisma from "../../prisma/prisma.js";

class FavoriteModel {
  async listByUser(userId) {
    const favs = await prisma.favorite.findMany({
      where: { userId: Number(userId) },
      include: { movie: true },
      orderBy: { createdAt: "desc" },
    });
    return favs.map((f) => ({
      id: f.movie.id,
      title: f.movie.title,
      year: f.movie.year ?? undefined,
      overview: f.movie.overview ?? undefined,
      genres: f.movie.genres ? JSON.parse(f.movie.genres) : undefined,
    }));
  }

  async add(userId, movieId) {
    // Usar upsert para evitar erro de constraint duplicada
    await prisma.favorite.upsert({
      where: { userId_movieId: { userId: Number(userId), movieId: Number(movieId) } },
      update: {}, // Se já existe, não faz nada
      create: { userId: Number(userId), movieId: Number(movieId) }
    });
    return { ok: true };
  }

  async remove(userId, movieId) {
    await prisma.favorite.delete({ where: { userId_movieId: { userId: Number(userId), movieId: Number(movieId) } } });
    return { ok: true };
  }
}

export default new FavoriteModel();
