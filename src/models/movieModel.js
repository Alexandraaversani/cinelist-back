import prisma from "../../prisma/prisma.js";

function parseArrayField(str) {
  if (!str) return undefined;
  try { return JSON.parse(str); } catch { return undefined; }
}

class MovieModel {
  async findAll({ q, genero, ano, page, pageSize }) {
    const where = {};
    if (q) {
      where.OR = [
        { title: { contains: q, mode: "insensitive" } },
        { overview: { contains: q, mode: "insensitive" } },
      ];
    }
    if (ano) where.year = Number(ano);

    const take = pageSize ? Math.min(Math.max(Number(pageSize), 1), 100) : undefined;
    const skip = page && take ? (Math.max(Number(page), 1) - 1) * take : undefined;

    const items = await prisma.movie.findMany({ where, orderBy: { createdAt: "desc" }, skip, take });
    const filtered = genero
      ? items.filter(m => (parseArrayField(m.genres) || []).some(g => g.toLowerCase() === String(genero).toLowerCase()))
      : items;
    return filtered.map(m => ({
      id: m.id,
      title: m.title,
      year: m.year ?? undefined,
      overview: m.overview ?? undefined,
      genres: parseArrayField(m.genres) || undefined,
    }));
  }

  async findById(id) {
    const m = await prisma.movie.findUnique({ where: { id: Number(id) } });
    if (!m) return null;
    return {
      id: m.id,
      title: m.title,
      year: m.year ?? undefined,
      overview: m.overview ?? undefined,
      genres: parseArrayField(m.genres) || undefined,
      cast: parseArrayField(m.cast) || undefined,
      releaseDate: m.releaseDate ?? undefined,
      rating: m.rating ?? undefined,
    };
  }

  async allGenres() {
    const items = await prisma.movie.findMany({ select: { genres: true } });
    const set = new Set();
    items.forEach(i => (parseArrayField(i.genres) || []).forEach(g => set.add(g)));
    return Array.from(set);
  }

  async allYears() {
    const items = await prisma.movie.findMany({ select: { year: true }, orderBy: { year: "desc" } });
    const set = new Set();
    items.forEach(i => { if (i.year != null) set.add(i.year); });
    return Array.from(set).sort((a,b)=>b-a);
  }
}

export default new MovieModel();
