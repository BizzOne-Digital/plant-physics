import { getProductBySlug } from "@/lib/products";
import { fail, ok } from "@/lib/api";

export async function GET(_req: Request, ctx: RouteContext<"/api/products/[slug]">) {
  const { slug } = await ctx.params;
  const product = await getProductBySlug(slug);
  return product ? ok(product) : fail("Product not found", 404);
}
