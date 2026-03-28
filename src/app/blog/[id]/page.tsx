import { getTravels, getTravel } from "@/lib/db";
import { notFound } from "next/navigation";
import { BlogPostingJsonLd } from "@/components/JsonLd";
import BlogContent from "./BlogContent";

export const revalidate = 60;

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const place = await getTravel(id);
  if (!place?.blog) return { title: "Not Found" };

  const url = `https://pusulamkendim.com/blog/${place.id}`;
  const ogImageUrl = `/api/og?title=${encodeURIComponent(place.blog.title.tr)}&city=${encodeURIComponent(place.city)}&country=${encodeURIComponent(place.country.tr)}`;

  return {
    title: place.blog.title.tr,
    description: place.blog.excerpt.tr,
    keywords: [
      ...place.tags,
      place.city,
      place.country.tr,
      "seyahat",
      "gezi rehberi",
    ],
    alternates: {
      canonical: url,
    },
    openGraph: {
      title: place.blog.title.tr,
      description: place.blog.excerpt.tr,
      url,
      type: "article",
      images: [
        {
          url: ogImageUrl,
          width: 1200,
          height: 630,
          alt: `${place.city} - ${place.blog.title.tr}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: place.blog.title.tr,
      description: place.blog.excerpt.tr,
      images: [ogImageUrl],
    },
  };
}

export default async function BlogPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const place = await getTravel(id);
  if (!place?.blog) notFound();

  const allTravels = await getTravels();
  const datePublished = place.date.length === 7 ? `${place.date}-01` : place.date;

  return (
    <>
      <BlogPostingJsonLd
        title={place.blog.title.tr}
        description={place.blog.excerpt.tr}
        datePublished={datePublished}
        image={place.blog.coverImage}
        url={`https://pusulamkendim.com/blog/${place.id}`}
      />
      <BlogContent place={place} allTravels={allTravels} />
    </>
  );
}
