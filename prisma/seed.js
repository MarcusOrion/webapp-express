import prisma from "../libs/prismaClient.js";

async function main() {
  console.log("Seeder started");
  // Rimozione eventuali dati esistenti (prima i giochi, poi le categorie)
  await prisma.videogame.deleteMany();
  await prisma.category.deleteMany();
  // Creazione categorie
  const games = [
    {
      title: "The Legend of Zelda: Breath of the Wild",
      description:
        "Link si risveglia dopo un sonno di cento anni ed esplora liberamente Hyrule per fermare la Calamità Ganon.",
      rating: 9.5,
      image: "images/zelda-botw.jpg",
      category: "Adventure",
    },
    {
      title: "The Witcher 3: Wild Hunt",
      description:
        "Geralt di Rivia cerca Ciri in un vasto mondo fantasy, tra mostri, intrighi e scelte difficili.",
      rating: 9.5,
      image: "images/witcher-3.jpg",
      category: "RPG",
    },
    {
      title: "DOOM Eternal",
      description:
        "Il Doom Slayer torna a combattere le orde demoniache che hanno invaso la Terra, in uno sparatutto frenetico.",
      rating: 8.8,
      image: "images/doom-eternal.jpg",
      category: "Shooter",
    },
    {
      title: "God of War",
      description:
        "Kratos e il figlio Atreus attraversano i regni della mitologia norrena per spargere le ceneri della madre.",
      rating: 9.4,
      image: "images/god-of-war.jpg",
      category: "Action",
    },
    {
      title: "Sid Meier's Civilization VI",
      description:
        "Strategico a turni in cui guidi una civiltà attraverso le epoche, tra ricerca, diplomazia e guerra.",
      rating: 8.5,
      image: "images/civilization-6.jpg",
      category: "Strategy",
    },
    {
      title: "Stardew Valley",
      description:
        "Erediti la fattoria del nonno: coltivi, peschi, esplori miniere e stringi legami con gli abitanti del paese.",
      rating: 9.0,
      image: "images/stardew-valley.jpg",
      category: "Simulation",
    },
    {
      title: "Forza Horizon 5",
      description:
        "Corse arcade in un grande mondo aperto ambientato in Messico, con centinaia di auto da collezionare.",
      rating: 8.7,
      image: "images/forza-horizon-5.jpg",
      category: "Racing",
    },
    {
      title: "EA Sports FC 24",
      description:
        "Simulazione calcistica con club e campionati reali, modalità carriera e partite online.",
      rating: 7.0,
      image: "images/fc-24.jpg",
      category: "Sports",
    },
    {
      title: "Resident Evil 4",
      description:
        "Leon S. Kennedy deve salvare la figlia del presidente da un villaggio in preda a un culto inquietante.",
      rating: 9.2,
      image: "images/resident-evil-4.jpg",
      category: "Horror",
    },
    {
      title: "Hollow Knight",
      description:
        "Un piccolo cavaliere esplora un regno sotterraneo di insetti, tra piattaforme, segreti e boss impegnativi.",
      rating: 9.1,
      image: "images/hollow-knight.jpg",
      category: "Platform",
    },
  ];
  const categoryName = [
    "Action",
    "Adventure",
    "RPG",
    "Shooter",
    "Strategy",
    "Simulation",
    "Racing",
    "Sports",
    "Horror",
    "Platform",
  ];
  await prisma.category.createMany({
    data: categoryName.map((category) => ({
      name: category,
    })),
  });

  // Lettura delle categorie appena create
  const categories = await prisma.category.findMany();

  // Creazione videogiochi
  const videogames = [];
  for (let index = 0; index < games.length; index++) {
    const game = games[index];
    // Cerca la categoria che ha lo stesso nome indicato nel gioco
    const category = categories.find((item) => item.name === game.category);
    videogames.push({
      title: game.title,
      description: game.description,
      rating: game.rating,
      image: game.image,
      categoryId: category.id,
    });
  }
  await prisma.videogame.createMany({
    data: videogames,
  });
}

main()
  .catch((e) => {
    console.log(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
