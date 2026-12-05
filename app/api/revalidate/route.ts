import crypto from "node:crypto";
import { revalidateTag } from "next/cache";

export async function POST(request: Request) {
  const body = await request.text();
  const signature = request.headers.get("x-microcms-signature") ?? "";
  const expected = crypto
    .createHmac("sha256", process.env.MICROCMS_WEBHOOK_SECRET!)
    .update(body)
    .digest("hex");

  // 署名が一致しない = microCMS以外からのリクエストなので拒否する
  if (
    signature.length !== expected.length ||
    !crypto.timingSafeEqual(Buffer.from(signature), Buffer.from(expected))
  ) {
    return new Response("Unauthorized", { status: 401 });
  }

  revalidateTag("reviews", { expire: 0 });
  revalidateTag("genres", { expire: 0 });
  return Response.json({ revalidated: true });
}