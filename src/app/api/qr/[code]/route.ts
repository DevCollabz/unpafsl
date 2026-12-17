import QRCode from "qrcode";
import { idToCode } from "@/data/leadership";
import { env } from "@/lib/env";
import { getRegister } from "@/lib/officials";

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
  const png = await QRCode.toBuffer(`${env.siteUrl}/verify/${canonical}`, {
    type: "png",
    errorCorrectionLevel: "M",
    margin: 2,
    width: 1024,
    color: { dark: "#072538", light: "#ffffff" },
  });
  return new Response(new Uint8Array(png), {
    headers: {
      "Content-Type": "image/png",
      "Content-Disposition": `attachment; filename="${canonical}-qr.png"`,
      "Cache-Control": "public, max-age=3600",
    },
  });
}
