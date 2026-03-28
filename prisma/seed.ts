import "dotenv/config";
import { PrismaClient } from "../src/generated/prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import { travels } from "../src/data/travels";

const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL! });
const prisma = new PrismaClient({ adapter });

async function main() {
  console.log("Seeding database...");

  // Remove destinations that no longer exist in travels.ts
  const existingIds = (await prisma.travelPlace.findMany({ select: { id: true } })).map(p => p.id);
  const travelIds = new Set(travels.map(t => t.id));
  for (const id of existingIds) {
    if (!travelIds.has(id)) {
      await prisma.travelPlace.delete({ where: { id } });
      console.log(`  Deleted: ${id}`);
    }
  }

  for (const place of travels) {
    // Delete old relations first for upsert
    await prisma.mustVisitPlace.deleteMany({ where: { travelPlaceId: place.id } });
    await prisma.whereToStayPlace.deleteMany({ where: { travelPlaceId: place.id } });

    const data = {
        id: place.id,
        city: place.city,
        countryTr: place.country.tr,
        countryEn: place.country.en,
        lat: place.lat,
        lng: place.lng,
        date: place.date,
        descriptionTr: place.description.tr,
        descriptionEn: place.description.en,
        tags: place.tags,
        image: place.image ?? null,

        // Blog
        blogTitleTr: place.blog?.title.tr ?? null,
        blogTitleEn: place.blog?.title.en ?? null,
        blogExcerptTr: place.blog?.excerpt.tr ?? null,
        blogExcerptEn: place.blog?.excerpt.en ?? null,
        blogContentTr: place.blog?.content.tr ?? null,
        blogContentEn: place.blog?.content.en ?? null,
        blogCoverImage: place.blog?.coverImage ?? null,

        // Country Info
        visaTr: place.countryInfo?.visa.tr ?? null,
        visaEn: place.countryInfo?.visa.en ?? null,
        currency: place.countryInfo?.currency ?? null,
        language: place.countryInfo?.language ?? null,
        bestTimeTr: place.countryInfo?.bestTime.tr ?? null,
        bestTimeEn: place.countryInfo?.bestTime.en ?? null,
        tipTr: place.countryInfo?.tip.tr ?? null,
        tipEn: place.countryInfo?.tip.en ?? null,

        // Music
        spotifyPlaylist: place.spotifyPlaylist ?? null,

        // Relations
        mustVisit: {
          create: (place.mustVisit ?? []).map((m) => ({
            name: m.name,
            descriptionTr: m.description.tr,
            descriptionEn: m.description.en,
            googleMapsUrl: m.googleMapsUrl,
          })),
        },
        whereToStay: {
          create: (place.whereToStay ?? []).map((w) => ({
            name: w.name,
            descriptionTr: w.description.tr,
            descriptionEn: w.description.en,
            googleMapsUrl: w.googleMapsUrl,
          })),
        },
    };

    await prisma.travelPlace.upsert({
      where: { id: place.id },
      update: { ...data, mustVisit: data.mustVisit, whereToStay: data.whereToStay },
      create: { id: place.id, ...data },
    });

    console.log(`  Seeded: ${place.city}`);
  }

  console.log(`Done! Seeded ${travels.length} places.`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
