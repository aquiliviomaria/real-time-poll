import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  await prisma.vote.deleteMany();
  await prisma.pollOption.deleteMany();
  await prisma.poll.deleteMany();

  await prisma.poll.create({
    data: {
      question: "Quem merece ser eleito o Melhor Jogador do Mundo em 2026?",
      active: true,
      options: {
        create: [
          {
            text: "Lionel Messi",
            countryName: "Argentina",
            countryFlag: "ar",
            imageUrl:
              "https://commons.wikimedia.org/wiki/Special:FilePath/Leo%20Messi%20Argentina%20v%20Egypt%207%20July%202026-1.jpg?width=600",
          },
          {
            text: "Kylian Mbappe",
            countryName: "Franca",
            countryFlag: "fr",
            imageUrl:
              "https://commons.wikimedia.org/wiki/Special:FilePath/Kylian%20Mbappe%20-%20France%20v%20Norway%20-%2026%20June%202026%20%28cropped%29.jpg?width=600",
          },
          {
            text: "Lamine Yamal",
            countryName: "Espanha",
            countryFlag: "es",
            imageUrl:
              "https://commons.wikimedia.org/wiki/Special:FilePath/Lamine%20Yamal%20in%202025.jpg?width=600",
          },
          {
            text: "Harry Kane",
            countryName: "Inglaterra",
            countryFlag: "gb-eng",
            imageUrl:
              "https://commons.wikimedia.org/wiki/Special:FilePath/Harry%20Kane%20England%20v%20Ghana%2023%20June%202026-219%20%28cropped%29.jpg?width=600",
          },
        ],
      },
    },
  });

  await prisma.poll.create({
    data: {
      question: "Qual runtime JavaScript usarias num novo backend?",
      active: false,
      options: {
        create: [
          { text: "Node.js" },
          { text: "Bun" },
          { text: "Deno" },
        ],
      },
    },
  });
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (error) => {
    console.error("Seed failed", error);
    await prisma.$disconnect();
    process.exit(1);
  });
