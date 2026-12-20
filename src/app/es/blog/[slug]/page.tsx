import { getPublicBlogPosts } from "@/lib/public-blog";
import type { Metadata } from "next";
import BlogArticlePage, { generateMetadata as metadataForLocale } from "../../../[locale]/blog/[slug]/page";
export const dynamic = "force-static";
export const revalidate = 3600;
export const dynamicParams = true;

export async function generateStaticParams() {
  return (await getPublicBlogPosts()).slice(0, 8).map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> { const { slug } = await params; return metadataForLocale({ params: Promise.resolve({ locale: "es", slug }) }); }
export default async function SpanishBlogArticlePage({ params }: { params: Promise<{ slug: string }> }) { const { slug } = await params; return <BlogArticlePage params={Promise.resolve({ locale: "es", slug })} />; }
