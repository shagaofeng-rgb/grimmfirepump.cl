import { afterEach, describe, expect, it, vi } from "vitest";
import { refreshArticle, refreshPublicContent } from "./refresh-public";
import { isCatalogPreview } from "./preview-content";
import { getPublicNews, getPublicNewsArticle } from "./industry-news";
import { industryEditions } from "./industryEditions";

const { revalidatePath, execute } = vi.hoisted(() => ({
  revalidatePath: vi.fn(),
  execute: vi.fn(),
}));
vi.mock("next/cache", () => ({ revalidatePath }));
vi.mock("./database", () => ({ getPublicReader: async () => ({ execute }) }));

afterEach(() => {
  vi.unstubAllEnvs();
  vi.resetAllMocks();
});

describe("public page regeneration", () => {
  it("uses fixtures only on a Preview without a database", () => {
    vi.stubEnv("DATABASE_URL", "");
    vi.stubEnv("VERCEL_ENV", "production");
    expect(isCatalogPreview()).toBe(false);
    vi.stubEnv("VERCEL_ENV", "preview");
    expect(isCatalogPreview()).toBe(true);
    vi.stubEnv("DATABASE_URL", "configured");
    expect(isCatalogPreview()).toBe(false);
  });

  it.each([["products", "productos"], ["news", "blog"]])("refreshes list, renamed details and XML for %s", (resource, segment) => {
    refreshPublicContent(resource);
    expect(revalidatePath.mock.calls).toEqual([
      [`/es/${segment}`],
      [`/es/${segment}/[slug]`, "page"],
      ["/sitemap.xml"],
    ]);
  });

  it("keeps webhooks specific to the new slug", () => {
    refreshArticle("blog", "nueva");
    expect(revalidatePath.mock.calls).toEqual([["/es/blog"], ["/es/blog/nueva"], ["/sitemap.xml"]]);
  });

  it("keeps the publisher's live list and news feed independent", () => {
    refreshArticle("noticias", "nueva");
    expect(revalidatePath.mock.calls).toEqual([["/es/noticias/nueva"], ["/sitemap.xml"]]);
  });

  it("does not invalidate content for lead or account updates", () => {
    for (const resource of ["leads", "users", "forms"]) refreshPublicContent(resource);
    expect(revalidatePath).not.toHaveBeenCalled();
  });

  it("does not resurrect an archived edition on a list or detail", async () => {
    vi.stubEnv("VERCEL_ENV", "test");
    const slug = String(industryEditions[0].slug);
    execute.mockResolvedValueOnce({ rows: [] })
      .mockResolvedValueOnce({ rows: [{ site_id: "cl" }] })
      .mockResolvedValueOnce({ rows: [{ slug }] })
      .mockResolvedValueOnce({ rows: [{ slug, status: "published", archived_at: "2026-04-10", published_at: "2026-04-09" }] });
    expect((await getPublicNews("cl")).some(row => row.slug === slug)).toBe(false);
    expect(await getPublicNewsArticle("cl", slug)).toBeNull();
  });
});
