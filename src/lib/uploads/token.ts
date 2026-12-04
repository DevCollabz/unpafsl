import { createHmac, timingSafeEqual } from "node:crypto";

/**
 * Upload references stored in form submissions. The server signs the
 * Cloudinary public id after a verified upload, so a submission can only
 * reference files that this site uploaded for that same user.
 *
 * Format: v1.<base64url(json)>.<base64url(hmac)>
 */
export interface UploadRef {
  /** Cloudinary public id (inside the private "authenticated" delivery type). */
  publicId: string;
  resourceType: "image" | "raw";
  format: string;
  bytes: number;
  name: string;
  userId: string;
  issuedAt: number;
}

const b64 = (b: Buffer | string) => Buffer.from(b).toString("base64url");

export function signUploadRef(ref: UploadRef, secret: string): string {
  const body = b64(JSON.stringify(ref));
  const mac = createHmac("sha256", secret).update(`upload:${body}`).digest();
  return `v1.${body}.${b64(mac)}`;
}

/** Returns the reference when the signature is valid (and, if given, belongs to `userId`). */
export function verifyUploadRef(token: string, secret: string, userId?: string): UploadRef | null {
  const [version, body, mac] = token.split(".");
  if (version !== "v1" || !body || !mac) return null;
  const expected = createHmac("sha256", secret).update(`upload:${body}`).digest();
  const given = Buffer.from(mac, "base64url");
  if (given.length !== expected.length || !timingSafeEqual(given, expected)) return null;
  try {
    const ref = JSON.parse(Buffer.from(body, "base64url").toString("utf8")) as UploadRef;
    if (typeof ref.publicId !== "string" || typeof ref.userId !== "string") return null;
    if (userId && ref.userId !== userId) return null;
    return ref;
  } catch {
    return null;
  }
}
