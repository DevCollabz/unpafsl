import { idToCode } from "@/data/leadership";
import { env } from "@/lib/env";
import { getRegister } from "@/lib/officials";
import { qrPngResponse } from "@/lib/qr-png";

/**
 * Print-quality PNG of an appointment's QR code (for ID cards and letters).
 * Only IDs in the register get a code, so the endpoint can't be used to mint
 * official-looking codes for arbitrary text.
 */
export async function GET(_req: Request, ctx: RouteContext<"/api/qr/[code]">) {
  const { code } = await ctx.params;
  const a = (await getRegister()).find(code);
  if (!a) return new Response("Not found", { status: 404 });
  const canonical = idToCode(a.regNo!);
  return qrPngResponse(`${env.siteUrl}/verify/${canonical}`, `${canonical}-qr.png`);
}
