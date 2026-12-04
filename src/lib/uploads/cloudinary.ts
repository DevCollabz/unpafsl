import "server-only";
import { v2 as cloudinary } from "cloudinary";
import { env, features } from "@/lib/env";

/**
 * Private document storage on Cloudinary. Files go to the "authenticated"
 * delivery type, so they are not publicly reachable; admins get short-lived
 * signed URLs. Only the server holds the API secret.
 */

export const MAX_UPLOAD_MB = 5;
export const ALLOWED_FORMATS = {
  image: ["jpg", "jpeg", "png", "webp"],
  document: ["jpg", "jpeg", "png", "webp", "pdf"],
} as const;

function configured() {
  if (!features.uploads) return null;
  cloudinary.config({
    cloud_name: env.cloudinary.cloudName,
    api_key: env.cloudinary.apiKey,
    api_secret: env.cloudinary.apiSecret,
    secure: true,
  });
  return cloudinary;
}

export interface UploadSignature {
  cloudName: string;
  apiKey: string;
  timestamp: number;
  signature: string;
  folder: string;
  type: "authenticated";
  allowedFormats: string;
  uploadUrl: string;
}

/** Signs a direct browser-to-Cloudinary upload restricted to the user's folder and allowed formats. */
export function signUpload(userId: string, kind: keyof typeof ALLOWED_FORMATS): UploadSignature | null {
  const c = configured();
  if (!c) return null;
  const timestamp = Math.round(Date.now() / 1000);
  const folder = `${env.cloudinary.folder}/submissions/${userId}`;
  const allowedFormats = ALLOWED_FORMATS[kind].join(",");
  const params = { timestamp, folder, type: "authenticated", allowed_formats: allowedFormats };
  const signature = c.utils.api_sign_request(params, env.cloudinary.apiSecret!);
  return {
    cloudName: env.cloudinary.cloudName!,
    apiKey: env.cloudinary.apiKey!,
    timestamp,
    signature,
    folder,
    type: "authenticated",
    allowedFormats,
    uploadUrl: `https://api.cloudinary.com/v1_1/${env.cloudinary.cloudName}/auto/upload`,
  };
}

/** Verifies the upload response Cloudinary returned to the browser (signature over public_id + version). */
export function verifyUploadResponse(publicId: string, version: number | string, signature: string): boolean {
  const c = configured();
  if (!c) return false;
  const expected = c.utils.api_sign_request({ public_id: publicId, version }, env.cloudinary.apiSecret!);
  return expected === signature;
}

/** Short-lived signed URL for an admin to view a private file. */
export function privateFileUrl(publicId: string, resourceType: "image" | "raw", format: string): string | null {
  const c = configured();
  if (!c) return null;
  return c.utils.private_download_url(publicId, format, {
    resource_type: resourceType,
    type: "authenticated",
    expires_at: Math.round(Date.now() / 1000) + 10 * 60,
  });
}
