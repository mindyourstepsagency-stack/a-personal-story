import { describe, expect, it } from "vitest";
import { bmi, bmiStatus, bmr, fatStatus, metabolicAgeStatus, visceralStatus } from "@/lib/wellness";

describe("wellness", () => {
  it("berekent BMI", () => expect(bmi(75.4, 190)).toBe(20.9));
  it("BMI 20.9 is gezond", () => expect(bmiStatus(20.9)).toBe("goed"));
  it("BMI 31 vraagt aandacht", () => expect(bmiStatus(31)).toBe("aandacht"));
  it("vet 17.1% bij man is goed", () => expect(fatStatus(17.1, "man")).toBe("goed"));
  it("visceraal vet 2.5 is goed", () => expect(visceralStatus(2.5)).toBe("goed"));
  it("metabolische leeftijd 20 bij 24 jaar is goed", () => expect(metabolicAgeStatus(20, 24)).toBe("goed"));
  it("BMR man 75kg 190cm 24j", () => expect(bmr(75.4, 190, 24, "man")).toBe(1827));
});
