/**
 * Portrait version of an official's photo.
 *
 * For Cloudinary URLs, asks Cloudinary to crop to a 4:5 portrait centred on
 * the face (c_thumb + g_face, head and shoulders), in the best format and quality for the browser. So any
 * uploaded photo (square, landscape, with flags above the person...) shows the
 * person properly, and the URL pasted into officials.ts needs no changes.
 * Local /media paths are returned unchanged.
 */
export function portraitUrl(src: string, width: number): string {
  const m = src.match(/^(https:\/\/res\.cloudinary\.com\/[^/]+\/image\/upload\/)(.*)$/);
  if (!m) return src;
  const [, base, rest] = m;
  // Drop a transformation that was already pasted in (e.g. c_fill,w_600/...), keep the version and public ID.
  const versioned = rest.match(/(?:^|\/)(v\d+\/.+)$/);
  const tail = versioned ? versioned[1] : rest;
  return `${base}c_thumb,g_face,ar_4:5,z_0.5,w_${width}/f_auto,q_auto/${tail}`;
}

/** Cloudinary already resizes and compresses, so Next's image optimizer is skipped for its URLs. */
export const isCloudinary = (src: string) => src.startsWith("https://res.cloudinary.com/");
