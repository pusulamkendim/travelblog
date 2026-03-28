import { NextRequest } from "next/server";
import { revalidateTag } from "next/cache";
import { prisma } from "@/lib/prisma";

function checkAuth(request: NextRequest): boolean {
  const auth = request.headers.get("authorization");
  return auth === `Bearer ${process.env.ADMIN_PASSWORD}`;
}

export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  if (!checkAuth(request)) {
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const { id } = await params;
    const place = await request.json();

    // Check if place exists
    const existing = await prisma.travelPlace.findUnique({ where: { id } });
    if (!existing) {
      return Response.json({ error: "Place not found" }, { status: 404 });
    }

    // Delete existing relations (will be recreated)
    await prisma.mustVisitPlace.deleteMany({ where: { travelPlaceId: id } });
    await prisma.whereToStayPlace.deleteMany({ where: { travelPlaceId: id } });

    await prisma.travelPlace.update({
      where: { id },
      data: {
        city: place.city,
        countryTr: place.country?.tr ?? "",
        countryEn: place.country?.en ?? "",
        lat: place.lat ?? 0,
        lng: place.lng ?? 0,
        date: place.date ?? "",
        descriptionTr: place.description?.tr ?? "",
        descriptionEn: place.description?.en ?? "",
        tags: place.tags ?? [],
        image: place.image ?? null,
        blogTitleTr: place.blog?.title?.tr ?? null,
        blogTitleEn: place.blog?.title?.en ?? null,
        blogExcerptTr: place.blog?.excerpt?.tr ?? null,
        blogExcerptEn: place.blog?.excerpt?.en ?? null,
        blogContentTr: place.blog?.content?.tr ?? null,
        blogContentEn: place.blog?.content?.en ?? null,
        blogCoverImage: place.blog?.coverImage ?? null,
        visaTr: place.countryInfo?.visa?.tr ?? null,
        visaEn: place.countryInfo?.visa?.en ?? null,
        currency: place.countryInfo?.currency ?? null,
        language: place.countryInfo?.language ?? null,
        bestTimeTr: place.countryInfo?.bestTime?.tr ?? null,
        bestTimeEn: place.countryInfo?.bestTime?.en ?? null,
        tipTr: place.countryInfo?.tip?.tr ?? null,
        tipEn: place.countryInfo?.tip?.en ?? null,
        spotifyPlaylist: place.spotifyPlaylist ?? null,
        mustVisit: {
          create: (place.mustVisit ?? []).map((m: { name: string; description: { tr: string; en: string }; googleMapsUrl: string }) => ({
            name: m.name,
            descriptionTr: m.description?.tr ?? "",
            descriptionEn: m.description?.en ?? "",
            googleMapsUrl: m.googleMapsUrl ?? "",
          })),
        },
        whereToStay: {
          create: (place.whereToStay ?? []).map((w: { name: string; description: { tr: string; en: string }; googleMapsUrl: string }) => ({
            name: w.name,
            descriptionTr: w.description?.tr ?? "",
            descriptionEn: w.description?.en ?? "",
            googleMapsUrl: w.googleMapsUrl ?? "",
          })),
        },
      },
    });

    revalidateTag("travels", "default");
    return Response.json({ success: true });
  } catch (err) {
    console.error("Failed to update place:", err);
    return Response.json({ error: "Failed to update place" }, { status: 500 });
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  if (!checkAuth(request)) {
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const { id } = await params;

    const existing = await prisma.travelPlace.findUnique({ where: { id } });
    if (!existing) {
      return Response.json({ error: "Place not found" }, { status: 404 });
    }

    await prisma.travelPlace.delete({ where: { id } });

    revalidateTag("travels", "default");
    return Response.json({ success: true });
  } catch (err) {
    console.error("Failed to delete place:", err);
    return Response.json({ error: "Failed to delete place" }, { status: 500 });
  }
}
