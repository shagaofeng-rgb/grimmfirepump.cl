import type { PublicBlogPost } from "./public-blog";

// This project has production-only database credentials. Only a database-free
// Vercel Preview may use the repository catalog and this read-only sample.
// Never cover up a database error or use fixtures for admin or writes.
export function isCatalogPreview() {
  return process.env.VERCEL_ENV === "preview" && !process.env.DATABASE_URL;
}

export const previewBlog: PublicBlogPost = {
  id: "preview-only",
  slug: "muestra-de-catalogo",
  title: "Vista previa del catálogo",
  excerpt: "Contenido de prueba para revisar la publicación.",
  content: "Esta entrada solo se muestra en el entorno de vista previa.",
  publishedAt: "2026-01-01T00:00:00Z",
  updatedAt: null,
  coverImageUrl: null,
  authorId: null,
  category: "Vista previa",
};
