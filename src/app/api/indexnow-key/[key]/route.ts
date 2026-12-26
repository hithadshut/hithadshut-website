import { INDEXNOW_KEY } from "@/lib/indexnow";

/**
 * IndexNow asks for a file at /<KEY>.txt that contains the key. next.config.ts
 * sends /<long name>.txt here. This used to be src/app/[key]/route.ts, a route
 * that caught every unknown address on the site and answered with an empty 404,
 * so visitors saw a blank page instead of not-found.tsx.
 */
export async function GET(_request: Request, { params }: { params: Promise<{ key: string }> }) {
  if ((await params).key !== INDEXNOW_KEY) return new Response("Not found", { status: 404 });
  return new Response(INDEXNOW_KEY, {
    headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "public, max-age=86400, must-revalidate" },
  });
}
