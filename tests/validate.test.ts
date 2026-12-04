import { describe, expect, it } from "vitest";
import { districts, provinceOf, provinces } from "@/data/regions";
import { forms } from "@/lib/forms/definitions";
import { validate } from "@/lib/forms/validate";

const validJoin = {
  firstName: "Nimal",
  lastName: "Perera",
  email: "nimal@example.lk",
  phone: "+94 77 123 4567",
  dob: "2000-01-15",
  countryOfBirth: "Sri Lanka",
  organization: "none",
  address: "12 Temple Road",
  district: "kandy",
  province: "central",
  education: "al",
  expertise: "writing|leadership",
  involvement: "member",
  fatherName: "Sunil",
  motherName: "Kamala",
  fatherDob: "1970-03-01",
  motherDob: "1972-07-09",
  fatherPob: "Kandy",
  motherPob: "Galle",
  maritalStatus: "single",
  emergencyName: "Sunil Perera",
  emergencyNumber: "0771234567",
  relation: "Father",
  nic: "200012345678",
  biography: "Volunteer teacher.",
  value: "Youth outreach.",
  signature: "Nimal Perera",
  date: "2026-11-01",
  consent: "true",
};

const now = new Date("2026-11-27T00:00:00Z");

describe("regions", () => {
  it("has Sri Lanka's 9 provinces and 25 districts", () => {
    expect(provinces).toHaveLength(9);
    expect(districts).toHaveLength(25);
    expect(new Set(districts).size).toBe(25);
    expect(provinceOf("jaffna")).toBe("northern");
  });
});

describe("validate", () => {
  it("accepts a complete membership application and normalises values", () => {
    const { errors, clean } = validate(forms.join, validJoin, { now });
    expect(errors).toEqual({});
    expect(clean.phone).toBe("+94771234567");
    expect(clean.expertise).toBe("writing|leadership");
  });

  it("reports missing required fields with codes", () => {
    const { errors } = validate(forms.join, {}, { now });
    expect(errors.firstName).toEqual({ code: "required" });
    expect(errors.consent).toEqual({ code: "consent" });
  });

  it.each([
    ["phone", "12345", "phone"],
    ["email", "not-an-email", "email"],
    ["nic", "ABC", "nic"],
    ["dob", "2030-01-01", "pastDate"],
    ["dob", "2023-02-30", "date"],
    ["organization", "spaceship", "option"],
    ["expertise", "writing|hacking", "options"],
  ])("rejects an invalid %s", (field, value, code) => {
    const { errors } = validate(forms.join, { ...validJoin, [field]: value }, { now });
    expect(errors[field]?.code).toBe(code);
  });

  it("accepts old and new NIC formats", () => {
    for (const nic of ["901234567V", "901234567x", "199012345678", "N1234567"]) {
      expect(validate(forms.join, { ...validJoin, nic }, { now }).errors.nic).toBeUndefined();
    }
  });

  it("rejects a district that is not in the chosen province", () => {
    const { errors } = validate(forms.join, { ...validJoin, district: "jaffna", province: "western" }, { now });
    expect(errors.district?.code).toBe("provinceMismatch");
  });

  it("enforces maximum lengths", () => {
    const { errors } = validate(forms.contact, { fullName: "x".repeat(121), email: "a@b.lk", subject: "s", message: "m" }, { now });
    expect(errors.fullName).toEqual({ code: "max", max: 120 });
  });

  it("only requires the registration number when the organization is registered", () => {
    const base = {
      organization: "Org",
      chief: "C",
      designation: "D",
      email: "o@org.lk",
      address: "A",
      district: "colombo",
      province: "western",
      projects: "P",
      date: "2026-11-01",
      consent: "true",
    };
    expect(validate(forms.partners, { ...base, registered: "no" }, { now }).errors).toEqual({});
    expect(validate(forms.partners, { ...base, registered: "yes" }, { now }).errors.registrationNumber?.code).toBe("required");
  });

  it("rejects upload values that cannot be verified", () => {
    const { errors } = validate(forms.join, { ...validJoin, photoUpload: "forged" }, { now, verifyUpload: () => false });
    expect(errors.photoUpload?.code).toBe("upload");
  });
});
