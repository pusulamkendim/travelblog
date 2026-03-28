Loaded Prisma config from prisma.config.ts.

-- CreateSchema
CREATE SCHEMA IF NOT EXISTS "public";

-- CreateTable
CREATE TABLE "TravelPlace" (
    "id" TEXT NOT NULL,
    "city" TEXT NOT NULL,
    "countryTr" TEXT NOT NULL,
    "countryEn" TEXT NOT NULL,
    "lat" DOUBLE PRECISION NOT NULL,
    "lng" DOUBLE PRECISION NOT NULL,
    "date" TEXT NOT NULL,
    "descriptionTr" TEXT NOT NULL,
    "descriptionEn" TEXT NOT NULL,
    "tags" TEXT[],
    "image" TEXT,
    "blogTitleTr" TEXT,
    "blogTitleEn" TEXT,
    "blogExcerptTr" TEXT,
    "blogExcerptEn" TEXT,
    "blogContentTr" TEXT,
    "blogContentEn" TEXT,
    "blogCoverImage" TEXT,
    "visaTr" TEXT,
    "visaEn" TEXT,
    "currency" TEXT,
    "language" TEXT,
    "bestTimeTr" TEXT,
    "bestTimeEn" TEXT,
    "tipTr" TEXT,
    "tipEn" TEXT,
    "spotifyPlaylist" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "TravelPlace_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "MustVisitPlace" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "descriptionTr" TEXT NOT NULL,
    "descriptionEn" TEXT NOT NULL,
    "googleMapsUrl" TEXT NOT NULL,
    "travelPlaceId" TEXT NOT NULL,

    CONSTRAINT "MustVisitPlace_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "WhereToStayPlace" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "descriptionTr" TEXT NOT NULL,
    "descriptionEn" TEXT NOT NULL,
    "googleMapsUrl" TEXT NOT NULL,
    "travelPlaceId" TEXT NOT NULL,

    CONSTRAINT "WhereToStayPlace_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "MustVisitPlace" ADD CONSTRAINT "MustVisitPlace_travelPlaceId_fkey" FOREIGN KEY ("travelPlaceId") REFERENCES "TravelPlace"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "WhereToStayPlace" ADD CONSTRAINT "WhereToStayPlace_travelPlaceId_fkey" FOREIGN KEY ("travelPlaceId") REFERENCES "TravelPlace"("id") ON DELETE CASCADE ON UPDATE CASCADE;

