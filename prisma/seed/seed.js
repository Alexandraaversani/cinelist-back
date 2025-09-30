import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";
const prisma = new PrismaClient();

async function main() {
  console.log("Iniciando seed CineList...");

  // Usuário padrão para login de teste
  const email = "teste@cine.list";
  const senha = "123456";
  const hash = await bcrypt.hash(senha, 10);
  await prisma.user.upsert({
    where: { email },
    update: {},
    create: { name: "Usuário Teste", email, password: hash },
  });

  // Alguns filmes
  const movies = [
    {
      title: "Inception",
      year: 2010,
      overview: "Um ladrão invade sonhos para roubar segredos.",
      genres: JSON.stringify(["Ação", "Ficção" ]),
      cast: JSON.stringify(["Leonardo DiCaprio", "Joseph Gordon-Levitt"]),
      releaseDate: "2010-07-16",
      rating: 8.7,
    },
    {
      title: "Interstellar",
      year: 2014,
      overview: "Exploradores viajam por um buraco de minhoca em busca de um novo lar.",
      genres: JSON.stringify(["Ficção", "Drama" ]),
      cast: JSON.stringify(["Matthew McConaughey", "Anne Hathaway"]),
      releaseDate: "2014-11-07",
      rating: 8.6,
    },
    {
      title: "The Matrix",
      year: 1999,
      overview: "Um hacker descobre a verdade sobre sua realidade.",
      genres: JSON.stringify(["Ação", "Ficção" ]),
      cast: JSON.stringify(["Keanu Reeves", "Carrie-Anne Moss"]),
      releaseDate: "1999-03-31",
      rating: 8.7,
    },
  ];

  for (const m of movies) {
    await prisma.movie.upsert({ where: { title: m.title }, update: {}, create: m });
  }

  console.log(`Seed concluído! Users=${await prisma.user.count()} Movies=${await prisma.movie.count()}`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });