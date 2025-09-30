import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

const additionalMovies = [
  // Mais Ação
  {
    title: "The Raid",
    year: 2011,
    overview: "Uma equipe SWAT fica presa em um prédio controlado por criminosos.",
    genres: JSON.stringify(["Ação", "Crime", "Thriller"]),
    cast: JSON.stringify(["Iko Uwais", "Joe Taslim", "Donny Alamsyah"]),
    releaseDate: "2011-09-08",
    rating: 7.6,
  },
  {
    title: "Mission: Impossible",
    year: 1996,
    overview: "Ethan Hunt é incriminado e deve limpar seu nome.",
    genres: JSON.stringify(["Ação", "Aventura", "Thriller"]),
    cast: JSON.stringify(["Tom Cruise", "Jon Voight", "Emmanuelle Béart"]),
    releaseDate: "1996-05-22",
    rating: 7.1,
  },
  {
    title: "Speed",
    year: 1994,
    overview: "Um ônibus não pode diminuir a velocidade ou explodirá.",
    genres: JSON.stringify(["Ação", "Thriller"]),
    cast: JSON.stringify(["Keanu Reeves", "Sandra Bullock", "Dennis Hopper"]),
    releaseDate: "1994-06-10",
    rating: 7.3,
  },
  {
    title: "Face/Off",
    year: 1997,
    overview: "Um agente do FBI troca de rosto com um terrorista.",
    genres: JSON.stringify(["Ação", "Crime", "Ficção Científica", "Thriller"]),
    cast: JSON.stringify(["John Travolta", "Nicolas Cage", "Joan Allen"]),
    releaseDate: "1997-06-27",
    rating: 7.3,
  },
  {
    title: "Heat",
    year: 1995,
    overview: "Um detetive persegue um ladrão profissional em Los Angeles.",
    genres: JSON.stringify(["Ação", "Crime", "Drama"]),
    cast: JSON.stringify(["Al Pacino", "Robert De Niro", "Val Kilmer"]),
    releaseDate: "1995-12-15",
    rating: 8.3,
  },

  // Mais Drama
  {
    title: "Goodfellas",
    year: 1990,
    overview: "A ascensão e queda de Henry Hill na máfia.",
    genres: JSON.stringify(["Crime", "Drama"]),
    cast: JSON.stringify(["Robert De Niro", "Ray Liotta", "Joe Pesci"]),
    releaseDate: "1990-09-21",
    rating: 8.7,
  },
  {
    title: "Taxi Driver",
    year: 1976,
    overview: "Um taxista solitário planeja um ato de violência política.",
    genres: JSON.stringify(["Crime", "Drama"]),
    cast: JSON.stringify(["Robert De Niro", "Jodie Foster", "Cybill Shepherd"]),
    releaseDate: "1976-02-07",
    rating: 8.2,
  },
  {
    title: "One Flew Over the Cuckoo's Nest",
    year: 1975,
    overview: "Um criminoso fingindo loucura muda a vida de pacientes psiquiátricos.",
    genres: JSON.stringify(["Drama"]),
    cast: JSON.stringify(["Jack Nicholson", "Louise Fletcher", "Danny DeVito"]),
    releaseDate: "1975-11-19",
    rating: 8.7,
  },
  {
    title: "Raging Bull",
    year: 1980,
    overview: "A autobiografia autodestrutiva do boxeador Jake LaMotta.",
    genres: JSON.stringify(["Drama", "Esporte"]),
    cast: JSON.stringify(["Robert De Niro", "Cathy Moriarty", "Joe Pesci"]),
    releaseDate: "1980-12-19",
    rating: 8.2,
  },
  {
    title: "There Will Be Blood",
    year: 2007,
    overview: "Um magnata do petróleo enfrenta um pregador evangélico.",
    genres: JSON.stringify(["Drama"]),
    cast: JSON.stringify(["Daniel Day-Lewis", "Paul Dano", "Ciarán Hinds"]),
    releaseDate: "2007-12-26",
    rating: 8.2,
  },

  // Mais Ficção Científica
  {
    title: "The Matrix Reloaded",
    year: 2003,
    overview: "Neo descobre mais sobre a Matrix e sua missão.",
    genres: JSON.stringify(["Ação", "Ficção Científica"]),
    cast: JSON.stringify(["Keanu Reeves", "Laurence Fishburne", "Carrie-Anne Moss"]),
    releaseDate: "2003-05-15",
    rating: 7.2,
  },
  {
    title: "Minority Report",
    year: 2002,
    overview: "Em 2054, crimes são prevenidos antes de acontecerem.",
    genres: JSON.stringify(["Ação", "Crime", "Ficção Científica"]),
    cast: JSON.stringify(["Tom Cruise", "Colin Farrell", "Samantha Morton"]),
    releaseDate: "2002-06-21",
    rating: 7.6,
  },
  {
    title: "District 9",
    year: 2009,
    overview: "Alienígenas refugiados vivem em favelas na África do Sul.",
    genres: JSON.stringify(["Ação", "Ficção Científica", "Thriller"]),
    cast: JSON.stringify(["Sharlto Copley", "Jason Cope", "Nathalie Boltt"]),
    releaseDate: "2009-08-14",
    rating: 7.9,
  },
  {
    title: "Elysium",
    year: 2013,
    overview: "Em 2154, os ricos vivem em uma estação espacial luxuosa.",
    genres: JSON.stringify(["Ação", "Drama", "Ficção Científica"]),
    cast: JSON.stringify(["Matt Damon", "Jodie Foster", "Sharlto Copley"]),
    releaseDate: "2013-08-09",
    rating: 6.6,
  },
  {
    title: "Edge of Tomorrow",
    year: 2014,
    overview: "Um soldado revive o mesmo dia de batalha contra alienígenas.",
    genres: JSON.stringify(["Ação", "Ficção Científica"]),
    cast: JSON.stringify(["Tom Cruise", "Emily Blunt", "Bill Paxton"]),
    releaseDate: "2014-06-06",
    rating: 7.9,
  },

  // Mais Terror
  {
    title: "The Conjuring",
    year: 2013,
    overview: "Investigadores paranormais ajudam uma família atormentada.",
    genres: JSON.stringify(["Terror", "Supernatural", "Thriller"]),
    cast: JSON.stringify(["Patrick Wilson", "Vera Farmiga", "Lili Taylor"]),
    releaseDate: "2013-07-19",
    rating: 7.5,
  },
  {
    title: "Hereditary",
    year: 2018,
    overview: "Uma família enfrenta eventos sobrenaturais após a morte da avó.",
    genres: JSON.stringify(["Drama", "Terror", "Supernatural"]),
    cast: JSON.stringify(["Toni Collette", "Gabriel Byrne", "Alex Wolff"]),
    releaseDate: "2018-06-08",
    rating: 7.3,
  },
  {
    title: "It Follows",
    year: 2014,
    overview: "Uma jovem é perseguida por uma presença sobrenatural.",
    genres: JSON.stringify(["Terror", "Supernatural"]),
    cast: JSON.stringify(["Maika Monroe", "Keir Gilchrist", "Olivia Luccardi"]),
    releaseDate: "2015-03-27",
    rating: 6.8,
  },
  {
    title: "The Babadook",
    year: 2014,
    overview: "Uma mãe e filho são atormentados por uma criatura de um livro infantil.",
    genres: JSON.stringify(["Drama", "Terror", "Thriller"]),
    cast: JSON.stringify(["Essie Davis", "Noah Wiseman", "Daniel Henshall"]),
    releaseDate: "2014-11-28",
    rating: 6.8,
  },
  {
    title: "Midsommar",
    year: 2019,
    overview: "Um casal visita um festival de verão sueco que se torna um pesadelo.",
    genres: JSON.stringify(["Drama", "Terror", "Thriller"]),
    cast: JSON.stringify(["Florence Pugh", "Jack Reynor", "Vilhelm Blomgren"]),
    releaseDate: "2019-07-03",
    rating: 7.1,
  },

  // Mais Comédia
  {
    title: "Dumb and Dumber",
    year: 1994,
    overview: "Dois amigos não muito inteligentes fazem uma viagem épica.",
    genres: JSON.stringify(["Comédia"]),
    cast: JSON.stringify(["Jim Carrey", "Jeff Daniels", "Lauren Holly"]),
    releaseDate: "1994-12-16",
    rating: 7.3,
  },
  {
    title: "Zoolander",
    year: 2001,
    overview: "Um modelo masculino tenta impedir um assassinato político.",
    genres: JSON.stringify(["Comédia"]),
    cast: JSON.stringify(["Ben Stiller", "Owen Wilson", "Christine Taylor"]),
    releaseDate: "2001-09-28",
    rating: 6.5,
  },
  {
    title: "Napoleon Dynamite",
    year: 2004,
    overview: "As aventuras de um adolescente awkward em Idaho.",
    genres: JSON.stringify(["Comédia"]),
    cast: JSON.stringify(["Jon Heder", "Efren Ramirez", "Jon Gries"]),
    releaseDate: "2004-06-11",
    rating: 6.9,
  },
  {
    title: "Step Brothers",
    year: 2008,
    overview: "Dois homens de meia-idade são forçados a morar juntos.",
    genres: JSON.stringify(["Comédia"]),
    cast: JSON.stringify(["Will Ferrell", "John C. Reilly", "Mary Steenburgen"]),
    releaseDate: "2008-07-25",
    rating: 6.9,
  },
  {
    title: "Tropic Thunder",
    year: 2008,
    overview: "Atores fazendo um filme de guerra enfrentam guerrilheiros reais.",
    genres: JSON.stringify(["Ação", "Comédia"]),
    cast: JSON.stringify(["Ben Stiller", "Jack Black", "Robert Downey Jr."]),
    releaseDate: "2008-08-13",
    rating: 7.1,
  },

  // Clássicos
  {
    title: "Citizen Kane",
    year: 1941,
    overview: "A ascensão e queda de um magnata da mídia.",
    genres: JSON.stringify(["Drama"]),
    cast: JSON.stringify(["Orson Welles", "Joseph Cotten", "Dorothy Comingore"]),
    releaseDate: "1941-05-01",
    rating: 8.3,
  },
  {
    title: "Vertigo",
    year: 1958,
    overview: "Um detetive desenvolve uma obsessão por uma mulher misteriosa.",
    genres: JSON.stringify(["Romance", "Thriller"]),
    cast: JSON.stringify(["James Stewart", "Kim Novak", "Barbara Bel Geddes"]),
    releaseDate: "1958-05-09",
    rating: 8.3,
  },
  {
    title: "Sunset Boulevard",
    year: 1950,
    overview: "Um roteirista fica envolvido com uma estrela decadente do cinema mudo.",
    genres: JSON.stringify(["Drama", "Romance"]),
    cast: JSON.stringify(["William Holden", "Gloria Swanson", "Erich von Stroheim"]),
    releaseDate: "1950-08-10",
    rating: 8.4,
  },
  {
    title: "8½",
    year: 1963,
    overview: "Um diretor de cinema luta com bloqueio criativo.",
    genres: JSON.stringify(["Drama"]),
    cast: JSON.stringify(["Marcello Mastroianni", "Anouk Aimée", "Claudia Cardinale"]),
    releaseDate: "1963-02-14",
    rating: 8.0,
  },
  {
    title: "Lawrence of Arabia",
    year: 1962,
    overview: "A história épica de T.E. Lawrence durante a Primeira Guerra Mundial.",
    genres: JSON.stringify(["Aventura", "Drama", "História"]),
    cast: JSON.stringify(["Peter O'Toole", "Alec Guinness", "Anthony Quinn"]),
    releaseDate: "1962-12-16",
    rating: 8.3,
  },

  // Filmes Internacionais
  {
    title: "Parasite",
    year: 2019,
    overview: "Uma família pobre se infiltra na vida de uma família rica.",
    genres: JSON.stringify(["Comédia", "Drama", "Thriller"]),
    cast: JSON.stringify(["Song Kang-ho", "Lee Sun-kyun", "Cho Yeo-jeong"]),
    releaseDate: "2019-05-30",
    rating: 8.5,
  },
  {
    title: "Cinema Paradiso",
    year: 1988,
    overview: "As memórias de um cineasta sobre sua infância na Sicília.",
    genres: JSON.stringify(["Drama", "Romance"]),
    cast: JSON.stringify(["Philippe Noiret", "Enzo Cannavale", "Antonella Attili"]),
    releaseDate: "1988-11-17",
    rating: 8.5,
  },
  {
    title: "Life is Beautiful",
    year: 1997,
    overview: "Um pai usa humor para proteger seu filho em um campo de concentração.",
    genres: JSON.stringify(["Comédia", "Drama", "Romance"]),
    cast: JSON.stringify(["Roberto Benigni", "Nicoletta Braschi", "Giorgio Cantarini"]),
    releaseDate: "1997-12-20",
    rating: 8.6,
  },
  {
    title: "Amélie",
    year: 2001,
    overview: "Uma jovem parisiense decide ajudar outros a encontrar a felicidade.",
    genres: JSON.stringify(["Comédia", "Romance"]),
    cast: JSON.stringify(["Audrey Tautou", "Mathieu Kassovitz", "Rufus"]),
    releaseDate: "2001-04-25",
    rating: 8.3,
  },
  {
    title: "City of God",
    year: 2002,
    overview: "A vida nas favelas do Rio de Janeiro nos anos 60 e 70.",
    genres: JSON.stringify(["Crime", "Drama"]),
    cast: JSON.stringify(["Alexandre Rodrigues", "Leandro Firmino", "Phellipe Haagensen"]),
    releaseDate: "2002-08-30",
    rating: 8.6,
  },

  // Documentários Ficcionais e Dramas Baseados em Fatos Reais
  {
    title: "The Pianist",
    year: 2002,
    overview: "Um pianista judeu sobrevive ao Holocausto em Varsóvia.",
    genres: JSON.stringify(["Drama", "História"]),
    cast: JSON.stringify(["Adrien Brody", "Thomas Kretschmann", "Frank Finlay"]),
    releaseDate: "2002-09-25",
    rating: 8.5,
  },
  {
    title: "Hotel Rwanda",
    year: 2004,
    overview: "Um homem protege refugiados durante o genocídio em Ruanda.",
    genres: JSON.stringify(["Drama", "História"]),
    cast: JSON.stringify(["Don Cheadle", "Sophie Okonedo", "Nick Nolte"]),
    releaseDate: "2004-12-22",
    rating: 8.1,
  },
  {
    title: "Spotlight",
    year: 2015,
    overview: "Jornalistas investigam abusos sexuais na Igreja Católica.",
    genres: JSON.stringify(["Crime", "Drama", "História"]),
    cast: JSON.stringify(["Mark Ruffalo", "Michael Keaton", "Rachel McAdams"]),
    releaseDate: "2015-11-06",
    rating: 8.1,
  },
  {
    title: "All the President's Men",
    year: 1976,
    overview: "Dois jornalistas investigam o escândalo Watergate.",
    genres: JSON.stringify(["Drama", "História", "Thriller"]),
    cast: JSON.stringify(["Dustin Hoffman", "Robert Redford", "Jack Nicholson"]),
    releaseDate: "1976-04-09",
    rating: 7.9,
  },
  {
    title: "Erin Brockovich",
    year: 2000,
    overview: "Uma mulher luta contra uma empresa poluidora.",
    genres: JSON.stringify(["Drama"]),
    cast: JSON.stringify(["Julia Roberts", "Albert Finney", "Aaron Eckhart"]),
    releaseDate: "2000-03-17",
    rating: 7.4,
  }
];

async function seedMoreMovies() {
  console.log(`Iniciando seed adicional de ${additionalMovies.length} filmes...`);
  
  let created = 0;
  let updated = 0;
  
  for (const movie of additionalMovies) {
    try {
      const existing = await prisma.movie.findUnique({
        where: { title: movie.title }
      });
      
      if (existing) {
        await prisma.movie.update({
          where: { title: movie.title },
          data: movie
        });
        updated++;
      } else {
        await prisma.movie.create({
          data: movie
        });
        created++;
      }
    } catch (error) {
      console.error(`Erro ao processar filme "${movie.title}":`, error.message);
    }
  }
  
  console.log(`Seed adicional concluído!`);
  console.log(`- Filmes criados: ${created}`);
  console.log(`- Filmes atualizados: ${updated}`);
  console.log(`- Total no banco: ${await prisma.movie.count()}`);
}

seedMoreMovies()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });