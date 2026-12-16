import { describe, expect, it } from "vitest";
import { portraitUrl } from "@/lib/photo";

const base = "https://res.cloudinary.com/demo/image/upload/";
const portrait = "c_thumb,g_face,ar_4:5,z_0.7,w_600/f_auto,q_auto/";

describe("portraitUrl", () => {
  it("adds a face-centred portrait crop to Cloudinary URLs", () => {
    expect(portraitUrl(`${base}v1797401594/hameed.jpg`, 600)).toBe(`${base}${portrait}v1797401594/hameed.jpg`);
  });
  it("crops card thumbnails square", () => {
    expect(portraitUrl(`${base}v1/x.jpg`, 240, "square")).toBe(`${base}c_thumb,g_face,ar_1:1,z_0.75,w_240/f_auto,q_auto/v1/x.jpg`);
  });
  it("replaces a transformation that was pasted in", () => {
    expect(portraitUrl(`${base}c_fill,g_face,w_600,h_750/v1/unpaf/x.jpg`, 600)).toBe(`${base}${portrait}v1/unpaf/x.jpg`);
  });
  it("keeps folders without a version untouched", () => {
    expect(portraitUrl(`${base}my_folder/x.jpg`, 600)).toBe(`${base}${portrait}my_folder/x.jpg`);
  });
  it("leaves local photos alone", () => {
    expect(portraitUrl("/media/people/x.jpg", 600)).toBe("/media/people/x.jpg");
  });
});
