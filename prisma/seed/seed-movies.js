import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

const movies = [
  // Ação
  {
    title: "Mad Max: Fury Road",
    year: 2015,
    overview: "Em um mundo pós-apocalíptico, Max se une a Furiosa em uma fuga épica.",
    genres: JSON.stringify(["Ação", "Aventura", "Ficção Científica"]),
    cast: JSON.stringify(["Tom Hardy", "Charlize Theron", "Nicholas Hoult"]),
    releaseDate: "2015-05-15",
    rating: 8.1,
  },
  {
    title: "John Wick",
    year: 2014,
    overview: "Um ex-assassino volta à ativa para vingar a morte de seu cachorro.",
    genres: JSON.stringify(["Ação", "Crime", "Thriller"]),
    cast: JSON.stringify(["Keanu Reeves", "Michael Nyqvist", "Alfie Allen"]),
    releaseDate: "2014-10-24",
    rating: 7.4,
  },
  {
    title: "Die Hard",
    year: 1988,
    overview: "Um policial enfrenta terroristas em um arranha-céu de Los Angeles.",
    genres: JSON.stringify(["Ação", "Thriller"]),
    cast: JSON.stringify(["Bruce Willis", "Alan Rickman", "Bonnie Bedelia"]),
    releaseDate: "1988-07-22",
    rating: 8.2,
  },
  {
    title: "Terminator 2: Judgment Day",
    year: 1991,
    overview: "Um cyborg do futuro protege John Connor de um assassino mais avançado.",
    genres: JSON.stringify(["Ação", "Ficção Científica", "Thriller"]),
    cast: JSON.stringify(["Arnold Schwarzenegger", "Linda Hamilton", "Edward Furlong"]),
    releaseDate: "1991-07-03",
    rating: 8.6,
  },
  {
    title: "The Dark Knight",
    year: 2008,
    overview: "Batman enfrenta o Coringa em uma batalha épica por Gotham City.",
    genres: JSON.stringify(["Ação", "Crime", "Drama"]),
    cast: JSON.stringify(["Christian Bale", "Heath Ledger", "Aaron Eckhart"]),
    releaseDate: "2008-07-18",
    rating: 9.0,
  },

  // Drama
  {
    title: "The Shawshank Redemption",
    year: 1994,
    overview: "Dois homens presos desenvolvem uma amizade ao longo de vários anos.",
    genres: JSON.stringify(["Drama"]),
    cast: JSON.stringify(["Tim Robbins", "Morgan Freeman", "Bob Gunton"]),
    releaseDate: "1994-09-23",
    rating: 9.3,
  },
  {
    title: "Forrest Gump",
    year: 1994,
    overview: "A vida extraordinária de um homem simples através de eventos históricos.",
    genres: JSON.stringify(["Drama", "Romance"]),
    cast: JSON.stringify(["Tom Hanks", "Robin Wright", "Gary Sinise"]),
    releaseDate: "1994-07-06",
    rating: 8.8,
  },
  {
    title: "The Godfather",
    year: 1972,
    overview: "A saga de uma família da máfia italiana-americana.",
    genres: JSON.stringify(["Crime", "Drama"]),
    cast: JSON.stringify(["Marlon Brando", "Al Pacino", "James Caan"]),
    releaseDate: "1972-03-24",
    rating: 9.2,
  },
  {
    title: "Schindler's List",
    year: 1993,
    overview: "A história real de Oskar Schindler salvando judeus durante o Holocausto.",
    genres: JSON.stringify(["Drama", "História"]),
    cast: JSON.stringify(["Liam Neeson", "Ben Kingsley", "Ralph Fiennes"]),
    releaseDate: "1993-12-15",
    rating: 9.0,
  },
  {
    title: "12 Years a Slave",
    year: 2013,
    overview: "A história real de Solomon Northup, vendido como escravo.",
    genres: JSON.stringify(["Drama", "História"]),
    cast: JSON.stringify(["Chiwetel Ejiofor", "Michael Fassbender", "Lupita Nyong'o"]),
    releaseDate: "2013-10-18",
    rating: 8.1,
  },

  // Comédia
  {
    title: "The Grand Budapest Hotel",
    year: 2014,
    overview: "As aventuras de um lendário concierge e seu protegido.",
    genres: JSON.stringify(["Comédia", "Drama"]),
    cast: JSON.stringify(["Ralph Fiennes", "F. Murray Abraham", "Mathieu Amalric"]),
    releaseDate: "2014-03-28",
    rating: 8.1,
  },
  {
    title: "Superbad",
    year: 2007,
    overview: "Dois amigos tentam conseguir álcool para uma festa antes da formatura.",
    genres: JSON.stringify(["Comédia"]),
    cast: JSON.stringify(["Jonah Hill", "Michael Cera", "Christopher Mintz-Plasse"]),
    releaseDate: "2007-08-17",
    rating: 7.6,
  },
  {
    title: "Anchorman",
    year: 2004,
    overview: "Um âncora de TV dos anos 70 lida com mudanças na redação.",
    genres: JSON.stringify(["Comédia"]),
    cast: JSON.stringify(["Will Ferrell", "Christina Applegate", "Paul Rudd"]),
    releaseDate: "2004-07-09",
    rating: 7.2,
  },
  {
    title: "The Hangover",
    year: 2009,
    overview: "Três amigos tentam reconstruir uma noite perdida em Las Vegas.",
    genres: JSON.stringify(["Comédia"]),
    cast: JSON.stringify(["Bradley Cooper", "Ed Helms", "Zach Galifianakis"]),
    releaseDate: "2009-06-05",
    rating: 7.7,
  },
  {
    title: "Ghostbusters",
    year: 1984,
    overview: "Três cientistas iniciam um negócio de caça-fantasmas em Nova York.",
    genres: JSON.stringify(["Comédia", "Fantasia"]),
    cast: JSON.stringify(["Bill Murray", "Dan Aykroyd", "Sigourney Weaver"]),
    releaseDate: "1984-06-08",
    rating: 7.8,
  },

  // Ficção Científica
  {
    title: "Blade Runner 2049",
    year: 2017,
    overview: "Um jovem blade runner descobre um segredo que pode acabar com a sociedade.",
    genres: JSON.stringify(["Ficção Científica", "Drama", "Thriller"]),
    cast: JSON.stringify(["Ryan Gosling", "Harrison Ford", "Ana de Armas"]),
    releaseDate: "2017-10-06",
    rating: 8.0,
  },
  {
    title: "Star Wars: A New Hope",
    year: 1977,
    overview: "Luke Skywalker se junta à Rebelião para destruir a Estrela da Morte.",
    genres: JSON.stringify(["Ficção Científica", "Aventura", "Fantasia"]),
    cast: JSON.stringify(["Mark Hamill", "Harrison Ford", "Carrie Fisher"]),
    releaseDate: "1977-05-25",
    rating: 8.6,
  },
  {
    title: "Alien",
    year: 1979,
    overview: "A tripulação de uma nave espacial enfrenta uma criatura alienígena mortal.",
    genres: JSON.stringify(["Ficção Científica", "Terror", "Thriller"]),
    cast: JSON.stringify(["Sigourney Weaver", "Tom Skerritt", "John Hurt"]),
    releaseDate: "1979-05-25",
    rating: 8.5,
  },
  {
    title: "Ex Machina",
    year: 2014,
    overview: "Um programador testa a inteligência artificial de um androide feminino.",
    genres: JSON.stringify(["Ficção Científica", "Drama", "Thriller"]),
    cast: JSON.stringify(["Domhnall Gleeson", "Alicia Vikander", "Oscar Isaac"]),
    releaseDate: "2015-04-24",
    rating: 7.7,
  },
  {
    title: "Arrival",
    year: 2016,
    overview: "Uma linguista tenta se comunicar com alienígenas que chegaram à Terra.",
    genres: JSON.stringify(["Ficção Científica", "Drama"]),
    cast: JSON.stringify(["Amy Adams", "Jeremy Renner", "Forest Whitaker"]),
    releaseDate: "2016-11-11",
    rating: 7.9,
  },

  // Terror
  {
    title: "The Exorcist",
    year: 1973,
    overview: "Uma menina é possuída por uma força demoníaca.",
    genres: JSON.stringify(["Terror", "Supernatural"]),
    cast: JSON.stringify(["Ellen Burstyn", "Max von Sydow", "Linda Blair"]),
    releaseDate: "1973-12-26",
    rating: 8.1,
  },
  {
    title: "Halloween",
    year: 1978,
    overview: "Michael Myers escapa e volta para sua cidade natal em uma noite de terror.",
    genres: JSON.stringify(["Terror", "Thriller"]),
    cast: JSON.stringify(["Donald Pleasence", "Jamie Lee Curtis", "Tony Moran"]),
    releaseDate: "1978-10-25",
    rating: 7.7,
  },
  {
    title: "A Nightmare on Elm Street",
    year: 1984,
    overview: "Freddy Krueger ataca adolescentes através de seus sonhos.",
    genres: JSON.stringify(["Terror", "Supernatural"]),
    cast: JSON.stringify(["Heather Langenkamp", "Johnny Depp", "Robert Englund"]),
    releaseDate: "1984-11-16",
    rating: 7.4,
  },
  {
    title: "The Shining",
    year: 1980,
    overview: "Um escritor lentamente enlouquece enquanto cuida de um hotel isolado.",
    genres: JSON.stringify(["Terror", "Drama", "Thriller"]),
    cast: JSON.stringify(["Jack Nicholson", "Shelley Duvall", "Danny Lloyd"]),
    releaseDate: "1980-05-23",
    rating: 8.4,
  },
  {
    title: "Get Out",
    year: 2017,
    overview: "Um jovem negro descobre segredos perturbadores na família de sua namorada.",
    genres: JSON.stringify(["Terror", "Thriller"]),
    cast: JSON.stringify(["Daniel Kaluuya", "Allison Williams", "Bradley Whitford"]),
    releaseDate: "2017-02-24",
    rating: 7.7,
  },

  // Romance
  {
    title: "Titanic",
    year: 1997,
    overview: "Um romance épico a bordo do navio condenado.",
    genres: JSON.stringify(["Romance", "Drama"]),
    cast: JSON.stringify(["Leonardo DiCaprio", "Kate Winslet", "Billy Zane"]),
    releaseDate: "1997-12-19",
    rating: 7.9,
  },
  {
    title: "The Notebook",
    year: 2004,
    overview: "A história de um amor que durou toda uma vida.",
    genres: JSON.stringify(["Romance", "Drama"]),
    cast: JSON.stringify(["Ryan Gosling", "Rachel McAdams", "Gena Rowlands"]),
    releaseDate: "2004-06-25",
    rating: 7.8,
  },
  {
    title: "Casablanca",
    year: 1942,
    overview: "Um americano expatriado deve escolher entre amor e virtude.",
    genres: JSON.stringify(["Romance", "Drama"]),
    cast: JSON.stringify(["Humphrey Bogart", "Ingrid Bergman", "Paul Henreid"]),
    releaseDate: "1943-01-23",
    rating: 8.5,
  },
  {
    title: "Before Sunrise",
    year: 1995,
    overview: "Dois jovens passam uma noite caminhando e conversando em Viena.",
    genres: JSON.stringify(["Romance", "Drama"]),
    cast: JSON.stringify(["Ethan Hawke", "Julie Delpy"]),
    releaseDate: "1995-01-27",
    rating: 8.1,
  },
  {
    title: "Eternal Sunshine of the Spotless Mind",
    year: 2004,
    overview: "Um casal tenta apagar as memórias um do outro após o término.",
    genres: JSON.stringify(["Romance", "Drama", "Ficção Científica"]),
    cast: JSON.stringify(["Jim Carrey", "Kate Winslet", "Kirsten Dunst"]),
    releaseDate: "2004-03-19",
    rating: 8.3,
  },

  // Thriller
  {
    title: "Seven",
    year: 1995,
    overview: "Dois detetives caçam um serial killer que mata baseado nos sete pecados.",
    genres: JSON.stringify(["Crime", "Drama", "Thriller"]),
    cast: JSON.stringify(["Morgan Freeman", "Brad Pitt", "Kevin Spacey"]),
    releaseDate: "1995-09-22",
    rating: 8.6,
  },
  {
    title: "Zodiac",
    year: 2007,
    overview: "A obsessão de três homens para capturar o assassino do Zodíaco.",
    genres: JSON.stringify(["Crime", "Drama", "Thriller"]),
    cast: JSON.stringify(["Jake Gyllenhaal", "Mark Ruffalo", "Anthony Edwards"]),
    releaseDate: "2007-03-02",
    rating: 7.7,
  },
  {
    title: "Gone Girl",
    year: 2014,
    overview: "Um homem se torna o principal suspeito do desaparecimento de sua esposa.",
    genres: JSON.stringify(["Thriller", "Drama", "Crime"]),
    cast: JSON.stringify(["Ben Affleck", "Rosamund Pike", "Neil Patrick Harris"]),
    releaseDate: "2014-10-03",
    rating: 8.1,
  },
  {
    title: "No Country for Old Men",
    year: 2007,
    overview: "Um caçador tropeça em uma negociação de drogas que deu errado.",
    genres: JSON.stringify(["Crime", "Drama", "Thriller"]),
    cast: JSON.stringify(["Tommy Lee Jones", "Javier Bardem", "Josh Brolin"]),
    releaseDate: "2007-11-21",
    rating: 8.2,
  },
  {
    title: "Prisoners",
    year: 2013,
    overview: "Um pai desesperado procura sua filha desaparecida.",
    genres: JSON.stringify(["Crime", "Drama", "Thriller"]),
    cast: JSON.stringify(["Hugh Jackman", "Jake Gyllenhaal", "Viola Davis"]),
    releaseDate: "2013-09-20",
    rating: 8.1,
  },

  // Aventura
  {
    title: "Indiana Jones: Raiders of the Lost Ark",
    year: 1981,
    overview: "O arqueólogo Indiana Jones busca a Arca da Aliança.",
    genres: JSON.stringify(["Aventura", "Ação"]),
    cast: JSON.stringify(["Harrison Ford", "Karen Allen", "Paul Freeman"]),
    releaseDate: "1981-06-12",
    rating: 8.4,
  },
  {
    title: "The Lord of the Rings: The Fellowship of the Ring",
    year: 2001,
    overview: "Frodo inicia sua jornada para destruir o Um Anel.",
    genres: JSON.stringify(["Aventura", "Drama", "Fantasia"]),
    cast: JSON.stringify(["Elijah Wood", "Ian McKellen", "Orlando Bloom"]),
    releaseDate: "2001-12-19",
    rating: 8.8,
  },
  {
    title: "Pirates of the Caribbean: The Curse of the Black Pearl",
    year: 2003,
    overview: "Jack Sparrow e Will Turner resgatam Elizabeth dos piratas amaldiçoados.",
    genres: JSON.stringify(["Aventura", "Ação", "Fantasia"]),
    cast: JSON.stringify(["Johnny Depp", "Orlando Bloom", "Keira Knightley"]),
    releaseDate: "2003-07-09",
    rating: 8.0,
  },
  {
    title: "Jurassic Park",
    year: 1993,
    overview: "Dinossauros clonados causam caos em um parque temático.",
    genres: JSON.stringify(["Aventura", "Ficção Científica", "Thriller"]),
    cast: JSON.stringify(["Sam Neill", "Laura Dern", "Jeff Goldblum"]),
    releaseDate: "1993-06-11",
    rating: 8.2,
  },
  {
    title: "The Princess Bride",
    year: 1987,
    overview: "Uma história de amor, aventura e vingança em um conto de fadas.",
    genres: JSON.stringify(["Aventura", "Família", "Fantasia", "Romance"]),
    cast: JSON.stringify(["Cary Elwes", "Robin Wright", "Mandy Patinkin"]),
    releaseDate: "1987-09-25",
    rating: 8.0,
  },

  // Animação
  {
    title: "Toy Story",
    year: 1995,
    overview: "Os brinquedos de Andy ganham vida quando ele não está por perto.",
    genres: JSON.stringify(["Animação", "Aventura", "Comédia", "Família"]),
    cast: JSON.stringify(["Tom Hanks", "Tim Allen", "Don Rickles"]),
    releaseDate: "1995-11-22",
    rating: 8.3,
  },
  {
    title: "Finding Nemo",
    year: 2003,
    overview: "Um peixe-palhaço procura por seu filho perdido no oceano.",
    genres: JSON.stringify(["Animação", "Aventura", "Comédia", "Família"]),
    cast: JSON.stringify(["Albert Brooks", "Ellen DeGeneres", "Alexander Gould"]),
    releaseDate: "2003-05-30",
    rating: 8.2,
  },
  {
    title: "Spirited Away",
    year: 2001,
    overview: "Uma menina entra em um mundo de espíritos e magia.",
    genres: JSON.stringify(["Animação", "Aventura", "Família", "Supernatural"]),
    cast: JSON.stringify(["Rumi Hiiragi", "Miyu Irino", "Mari Natsuki"]),
    releaseDate: "2003-09-20",
    rating: 9.2,
  },
  {
    title: "WALL-E",
    year: 2008,
    overview: "Um robô solitário descobre o amor e muda o destino da humanidade.",
    genres: JSON.stringify(["Animação", "Aventura", "Família", "Ficção Científica"]),
    cast: JSON.stringify(["Ben Burtt", "Elissa Knight", "Jeff Garlin"]),
    releaseDate: "2008-06-27",
    rating: 8.4,
  },
  {
    title: "Up",
    year: 2009,
    overview: "Um idoso viajante e um escoteiro vivem uma aventura extraordinária.",
    genres: JSON.stringify(["Animação", "Aventura", "Comédia", "Drama", "Família"]),
    cast: JSON.stringify(["Ed Asner", "Christopher Plummer", "Jordan Nagai"]),
    releaseDate: "2009-05-29",
    rating: 8.3,
  },

  // Musicais
  {
    title: "La La Land",
    year: 2016,
    overview: "Uma atriz aspirante e um pianista de jazz se apaixonam em Los Angeles.",
    genres: JSON.stringify(["Musical", "Drama", "Romance"]),
    cast: JSON.stringify(["Ryan Gosling", "Emma Stone", "John Legend"]),
    releaseDate: "2016-12-09",
    rating: 8.0,
  },
  {
    title: "The Greatest Showman",
    year: 2017,
    overview: "A história do fundador do circo Barnum & Bailey.",
    genres: JSON.stringify(["Musical", "Drama", "Biografia"]),
    cast: JSON.stringify(["Hugh Jackman", "Michelle Williams", "Zac Efron"]),
    releaseDate: "2017-12-20",
    rating: 7.5,
  },
  {
    title: "Mamma Mia!",
    year: 2008,
    overview: "Uma jovem tenta descobrir quem é seu pai antes de seu casamento.",
    genres: JSON.stringify(["Musical", "Comédia", "Romance"]),
    cast: JSON.stringify(["Meryl Streep", "Amanda Seyfried", "Pierce Brosnan"]),
    releaseDate: "2008-07-18",
    rating: 6.5,
  },
  {
    title: "Chicago",
    year: 2002,
    overview: "Duas mulheres competem por fama e liberdade na Chicago dos anos 20.",
    genres: JSON.stringify(["Musical", "Crime", "Drama"]),
    cast: JSON.stringify(["Renée Zellweger", "Catherine Zeta-Jones", "Richard Gere"]),
    releaseDate: "2002-12-27",
    rating: 7.1,
  },
  {
    title: "Singin' in the Rain",
    year: 1952,
    overview: "A transição de Hollywood para os filmes falados.",
    genres: JSON.stringify(["Musical", "Comédia", "Romance"]),
    cast: JSON.stringify(["Gene Kelly", "Donald O'Connor", "Debbie Reynolds"]),
    releaseDate: "1952-04-11",
    rating: 8.3,
  },

  // Biografias
  {
    title: "The Social Network",
    year: 2010,
    overview: "A criação do Facebook e as batalhas legais que se seguiram.",
    genres: JSON.stringify(["Drama", "Biografia"]),
    cast: JSON.stringify(["Jesse Eisenberg", "Andrew Garfield", "Justin Timberlake"]),
    releaseDate: "2010-10-01",
    rating: 7.7,
  },
  {
    title: "Bohemian Rhapsody",
    year: 2018,
    overview: "A história de Freddie Mercury e da banda Queen.",
    genres: JSON.stringify(["Drama", "Biografia", "Musical"]),
    cast: JSON.stringify(["Rami Malek", "Lucy Boynton", "Gwilym Lee"]),
    releaseDate: "2018-11-02",
    rating: 7.9,
  },
  {
    title: "Gandhi",
    year: 1982,
    overview: "A vida do líder pacifista indiano Mahatma Gandhi.",
    genres: JSON.stringify(["Drama", "Biografia", "História"]),
    cast: JSON.stringify(["Ben Kingsley", "John Gielgud", "Rohini Hattangadi"]),
    releaseDate: "1982-12-06",
    rating: 8.0,
  },
  {
    title: "Malcolm X",
    year: 1992,
    overview: "A biografia do ativista pelos direitos civis Malcolm X.",
    genres: JSON.stringify(["Drama", "Biografia", "História"]),
    cast: JSON.stringify(["Denzel Washington", "Angela Bassett", "Delroy Lindo"]),
    releaseDate: "1992-11-18",
    rating: 7.7,
  },
  {
    title: "A Beautiful Mind",
    year: 2001,
    overview: "A vida do matemático gênio John Nash e sua luta contra a esquizofrenia.",
    genres: JSON.stringify(["Drama", "Biografia"]),
    cast: JSON.stringify(["Russell Crowe", "Jennifer Connelly", "Ed Harris"]),
    releaseDate: "2001-12-21",
    rating: 8.2,
  }
];

async function seedMovies() {
  console.log(`Iniciando seed de ${movies.length} filmes...`);
  
  let created = 0;
  let updated = 0;
  
  for (const movie of movies) {
    try {
      const result = await prisma.movie.upsert({
        where: { title: movie.title },
        update: movie,
        create: movie,
      });
      
      if (result.createdAt === result.updatedAt) {
        created++;
      } else {
        updated++;
      }
    } catch (error) {
      console.error(`Erro ao processar filme "${movie.title}":`, error.message);
    }
  }
  
  console.log(`Seed de filmes concluído!`);
  console.log(`- Filmes criados: ${created}`);
  console.log(`- Filmes atualizados: ${updated}`);
  console.log(`- Total no banco: ${await prisma.movie.count()}`);
}

seedMovies()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });