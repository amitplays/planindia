import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { collections, collectionBySlug } from "@/lib/data";
import { PackageDetail } from "@/components/PackageDetail";

export function generateStaticParams() {
  return collections.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const c = collectionBySlug(slug);
  if (!c) return { title: "Journey not found" };
  return {
    title: c.name,
    description: `${c.tagline}. ${c.blurb}`,
  };
}

export default async function CollectionPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const collection = collectionBySlug(slug);
  if (!collection) notFound();
  return <PackageDetail collection={collection} />;
}
