import { env } from "@/lib/env";
import { qrPngResponse } from "@/lib/qr-png";

/** QR code of the website itself, shown for people without a registration number. */
export const GET = () => qrPngResponse(env.siteUrl, "unpafsl-website-qr.png");
