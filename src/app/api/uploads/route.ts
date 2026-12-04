import { getCurrentUser } from "@/lib/auth/server";
import { env } from "@/lib/env";
import { ALLOWED_FORMATS, MAX_UPLOAD_MB, signUpload, verifyUploadResponse } from "@/lib/uploads/cloudinary";
import { signUploadRef } from "@/lib/uploads/token";

/*
  Two-step direct upload (the file never passes through this server):
  1. POST { action: "sign", kind } -> signed Cloudinary parameters
  2. browser uploads to Cloudinary, then POST { action: "confirm", ...response }
     -> the server verifies Cloudinary's signature and returns a signed reference
        that the form submits. Submissions only accept references signed here.
*/

type Body =
  | { action: "sign"; kind: keyof typeof ALLOWED_FORMATS }
  | {
      action: "confirm";
      kind: keyof typeof ALLOWED_FORMATS;
      public_id: string;
      version: number;
      signature: string;
      resource_type: "image" | "raw";
      format?: string;
      bytes: number;
      original_filename?: string;
    };

export async function POST(req: Request) {
  const user = await getCurrentUser();
  if (!user) return Response.json({ code: "unauthorized" }, { status: 401 });
  if (!env.authSecret) return Response.json({ code: "unavailable" }, { status: 503 });

  const body = (await req.json().catch(() => null)) as Body | null;
  if (!body || !(body.kind in ALLOWED_FORMATS)) return Response.json({ code: "bad_request" }, { status: 400 });

  if (body.action === "sign") {
    const signed = signUpload(user.id, body.kind);
    return signed ? Response.json(signed) : Response.json({ code: "unavailable" }, { status: 503 });
  }

  if (body.action === "confirm") {
    const format = (body.format ?? body.public_id.split(".").pop() ?? "").toLowerCase();
    const inUserFolder = body.public_id.startsWith(`${env.cloudinary.folder}/submissions/${user.id}/`);
    const allowed = (ALLOWED_FORMATS[body.kind] as readonly string[]).includes(format);
    if (
      !inUserFolder ||
      !allowed ||
      body.bytes > MAX_UPLOAD_MB * 1024 * 1024 ||
      !verifyUploadResponse(body.public_id, body.version, body.signature)
    ) {
      return Response.json({ code: "rejected" }, { status: 400 });
    }
    const ref = signUploadRef(
      {
        publicId: body.public_id,
        resourceType: body.resource_type === "raw" ? "raw" : "image",
        format,
        bytes: body.bytes,
        name: String(body.original_filename ?? "file").slice(0, 120),
        userId: user.id,
        issuedAt: Date.now(),
      },
      env.authSecret,
    );
    return Response.json({ ref, name: body.original_filename ?? "file" });
  }

  return Response.json({ code: "bad_request" }, { status: 400 });
}
