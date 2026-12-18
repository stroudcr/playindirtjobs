import { describe, expect, it } from "vitest";
import { formatSalary, isDollarAmount } from "@/lib/utils";
import { draftJobDataSchema } from "@/lib/validations";

describe("job pay", () => {
  it("preserves cents for flat and ranged rates", () => {
    expect(formatSalary(19.33, 19.33, "hourly")).toBe("$19.33/hr");
    expect(formatSalary(15.1, 17.25, "hourly")).toBe("$15.10/hr - $17.25/hr");
    expect(formatSalary(2132.41, 2132.41, "monthly")).toBe("$2,132.41/mo");
    expect(formatSalary(42500, 42500, "annual")).toBe("$42,500");
  });
  it("accepts cents and rejects fractions of a cent", () => {
    expect(isDollarAmount(19.33)).toBe(true);
    expect(isDollarAmount(19.333)).toBe(false);
    expect(isDollarAmount(-1)).toBe(false);
    expect(isDollarAmount(Infinity)).toBe(false);
    expect(draftJobDataSchema.safeParse({ salaryType: "monthly", salaryMin: 2132.41 }).success).toBe(true);
    expect(draftJobDataSchema.safeParse({ salaryMin: 18.003 }).success).toBe(false);
  });
  it("does not imply a wage when the employer gives none", () => {
    expect(formatSalary(null, null)).toBe("Pay not disclosed");
  });
});
