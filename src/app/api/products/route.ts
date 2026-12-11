import { parseProductQuery, queryProducts } from "@/lib/products";
import { ok } from "@/lib/api";

export async function GET(req: Request) {
  const sp = Object.fromEntries(new URL(req.url).searchParams);
  const result = await queryProducts(parseProductQuery(sp));
  return ok(result);
}
