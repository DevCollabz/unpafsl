/**
 * Face-centred versions of an official's photo.
 *
 * For Cloudinary URLs, Cloudinary crops around the face (c_thumb + g_face),
 * so any uploaded photo shows the person properly whatever its shape or
 * background, and the URL pasted into officials.ts needs no transformation.
 *   "square":   head and shoulders, for card thumbnails
 *   "portrait": 4:5, a little wider framing, for the ID card and profile page
 * Local /media paths are returned unchanged.
 */
const SHAPES = {
  square: "ar_1:1,z_0.75",
  portrait: "ar_4:5,z_0.7",
} as const;
export type PhotoShape = keyof typeof SHAPES;

export function portraitUrl(src: string, width: number, shape: PhotoShape = "portrait"): string {
  const m = src.match(/^(https:\/\/res\.cloudinary\.com\/[^/]+\/image\/upload\/)(.*)$/);
  if (!m) return src;
  const [, base, rest] = m;
  // Drop a transformation that was pasted in before the version (v123/...), keep version and public ID.
  const versioned = rest.match(/(?:^|\/)(v\d+\/.+)$/);
  const tail = versioned ? versioned[1] : rest;
  return `${base}c_thumb,g_face,${SHAPES[shape]},w_${width}/f_auto,q_auto/${tail}`;
}

/** Cloudinary already resizes and compresses, so Next's image optimizer is skipped for its URLs. */
export const isCloudinary = (src: string) => src.startsWith("https://res.cloudinary.com/");
