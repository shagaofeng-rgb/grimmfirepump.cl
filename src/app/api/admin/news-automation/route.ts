import { fail, requireAdmin } from "@/lib/admin-api";

// Keep the same permission check for saved bookmarks and queued admin requests.
export async function POST() {
  const auth = await requireAdmin("news:publish");
  if ("response" in auth) return auth.response;
  return fail("news_automation_disabled", 410);
}
