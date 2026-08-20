import { PrismaClient } from "@prisma/client";
import { destinations } from "../lib/mock-data/destinations";

const prisma = new PrismaClient();

async function main() {
  console.log(`Seeding ${destinations.length} destinations...`);

  for (const d of destinations) {
    await prisma.destination.upsert({
      where: { slug: d.slug },
      update: {
        city: d.city,
        country: d.country,
        continent: d.continent,
        airportCode: d.airportCode,
        heroImage: d.heroImage,
        summary: d.summary,
        content: d.content,
        neighborhoods: d.neighborhoods,
        trending: d.trending ?? false,
        avgHotelPrice: d.avgHotelPrice,
      },
      create: {
        slug: d.slug,
        city: d.city,
        country: d.country,
        continent: d.continent,
        airportCode: d.airportCode,
        heroImage: d.heroImage,
        summary: d.summary,
        content: d.content,
        neighborhoods: d.neighborhoods,
        trending: d.trending ?? false,
        avgHotelPrice: d.avgHotelPrice,
      },
    });
  }

  const adminEmail = process.env.SEED_ADMIN_EMAIL;
  if (adminEmail) {
    await prisma.user.upsert({
      where: { email: adminEmail },
      update: { role: "admin" },
      create: { email: adminEmail, name: "Admin", role: "admin" },
    });
    console.log(`Ensured admin user: ${adminEmail}`);
  }

  console.log("Seed complete.");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
