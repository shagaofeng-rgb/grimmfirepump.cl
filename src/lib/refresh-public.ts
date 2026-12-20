import { revalidatePath } from "next/cache";

// Run only from authenticated write handlers, after a successful write.
// Route patterns cover old slugs on renames and cached 404s on republication.
export function refreshPublicContent(resource: string) {
  switch (resource) {
    case "products":
      revalidatePath("/es/productos");
      revalidatePath("/es/productos/[slug]", "page");
      break;
    case "news": // Admin news_articles are rendered as the public blog.
      revalidatePath("/es/blog");
      revalidatePath("/es/blog/[slug]", "page");
      break;
    default:
      return;
  }
  revalidatePath("/sitemap.xml");
}

// Invalidate just the new slug. The publisher checks the live list and the
// separate news feed inside the same request, before Next flushes invalidations.
export function refreshArticle(kind: "blog" | "noticias", slug: string) {
  if (kind === "blog") revalidatePath("/es/blog");
  revalidatePath(`/es/${kind}/${slug}`);
  revalidatePath("/sitemap.xml");
}
