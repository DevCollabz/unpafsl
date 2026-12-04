import { describe, expect, it } from "vitest";
import { safeNext } from "@/lib/auth/safe-next";
import { asRole, can } from "@/lib/auth/roles";
import { signUploadRef, verifyUploadRef, type UploadRef } from "@/lib/uploads/token";

const ref: UploadRef = {
  publicId: "unpaf/submissions/u1/abc",
  resourceType: "image",
  format: "jpg",
  bytes: 1000,
  name: "photo.jpg",
  userId: "u1",
  issuedAt: 1,
};
const secret = "x".repeat(40);

describe("upload references", () => {
  it("round-trips a signed reference", () => {
    expect(verifyUploadRef(signUploadRef(ref, secret), secret, "u1")).toEqual(ref);
  });

  it("rejects tampering, the wrong secret and another user's file", () => {
    const token = signUploadRef(ref, secret);
    const [v, body, mac] = token.split(".");
    const forged = Buffer.from(JSON.stringify({ ...ref, publicId: "someone/else" })).toString("base64url");
    expect(verifyUploadRef(`${v}.${forged}.${mac}`, secret)).toBeNull();
    expect(verifyUploadRef(token, "y".repeat(40))).toBeNull();
    expect(verifyUploadRef(token, secret, "u2")).toBeNull();
    expect(verifyUploadRef(`${v}.${body}`, secret)).toBeNull();
    expect(verifyUploadRef("garbage", secret)).toBeNull();
  });
});

describe("roles", () => {
  it("grants permissions by role", () => {
    expect(can("member", "admin.access")).toBe(false);
    expect(can("viewer", "submissions.read")).toBe(true);
    expect(can("viewer", "submissions.update")).toBe(false);
    expect(can("editor", "submissions.update")).toBe(true);
    expect(can("editor", "submissions.delete")).toBe(false);
    expect(can("admin", "users.manage")).toBe(true);
  });

  it("treats unknown roles as member", () => {
    expect(asRole("superuser")).toBe("member");
    expect(can("superuser", "admin.access")).toBe(false);
  });
});

describe("safeNext", () => {
  it.each([
    ["/admin", "/admin"],
    ["//evil.example", "/account"],
    ["/\\evil.example", "/account"],
    ["https://evil.example", "/account"],
    [undefined, "/account"],
    [["/news", "/x"], "/news"],
  ])("%s -> %s", (input, expected) => {
    expect(safeNext(input)).toBe(expected);
  });
});
