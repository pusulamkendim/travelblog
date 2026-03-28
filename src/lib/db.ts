import { prisma } from "@/lib/prisma";
import { unstable_cache } from "next/cache";
import type { TravelPlace } from "@/data/travels";

function mapDbToTravelPlace(p: Awaited<ReturnType<typeof prisma.travelPlace.findMany<{ include: { mustVisit: true; whereToStay: true } }>>>[number]): TravelPlace {
  return {
    id: p.id,
    city: p.city,
    country: { tr: p.countryTr, en: p.countryEn },
    lat: p.lat,
    lng: p.lng,
    date: p.date,
    description: { tr: p.descriptionTr, en: p.descriptionEn },
    tags: p.tags,
    image: p.image || undefined,
    blog: p.blogTitleTr
      ? {
          title: { tr: p.blogTitleTr!, en: p.blogTitleEn! },
          excerpt: { tr: p.blogExcerptTr!, en: p.blogExcerptEn! },
          content: { tr: p.blogContentTr!, en: p.blogContentEn! },
          coverImage: p.blogCoverImage!,
        }
      : undefined,
    countryInfo: p.currency
      ? {
          visa: { tr: p.visaTr!, en: p.visaEn! },
          currency: p.currency!,
          language: p.language!,
          bestTime: { tr: p.bestTimeTr!, en: p.bestTimeEn! },
          tip: { tr: p.tipTr!, en: p.tipEn! },
        }
      : undefined,
    spotifyPlaylist: p.spotifyPlaylist || undefined,
    mustVisit: p.mustVisit.map((m) => ({
      name: m.name,
      description: { tr: m.descriptionTr, en: m.descriptionEn },
      googleMapsUrl: m.googleMapsUrl,
    })),
    whereToStay: p.whereToStay.map((w) => ({
      name: w.name,
      description: { tr: w.descriptionTr, en: w.descriptionEn },
      googleMapsUrl: w.googleMapsUrl,
    })),
  };
}

const _getTravels = async (): Promise<TravelPlace[]> => {
  const places = await prisma.travelPlace.findMany({
    include: { mustVisit: true, whereToStay: true },
    orderBy: { date: "asc" },
  });
  return places.map(mapDbToTravelPlace);
};

export const getTravels = unstable_cache(_getTravels, ["travels"], {
  revalidate: 60,
  tags: ["travels"],
});

const _getTravel = async (id: string): Promise<TravelPlace | null> => {
  const p = await prisma.travelPlace.findUnique({
    where: { id },
    include: { mustVisit: true, whereToStay: true },
  });
  if (!p) return null;
  return mapDbToTravelPlace(p as Parameters<typeof mapDbToTravelPlace>[0]);
};

export const getTravel = (id: string) =>
  unstable_cache(() => _getTravel(id), ["travel", id], {
    revalidate: 60,
    tags: ["travels"],
  })();
