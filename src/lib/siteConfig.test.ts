import { describe, it, expect } from "vitest";
import { siteConfig, absoluteUrl, yearsLicensed, yearsInvesting } from "./siteConfig";

describe("siteConfig", () => {
  it("has a SITE_URL with no trailing slash", () => {
    expect(siteConfig.url).toBe("https://www.lucasmurphyrealestate.com");
    expect(siteConfig.url.endsWith("/")).toBe(false);
  });

  it("serves four Wisconsin counties", () => {
    expect(siteConfig.counties).toHaveLength(4);
    expect(siteConfig.counties).toContain("Waukesha");
  });

  it("yearsLicensed ticks up on each Aug 1 anniversary", () => {
    expect(yearsLicensed(new Date(2026, 6, 31))).toBe(1); // Jul 31 2026
    expect(yearsLicensed(new Date(2026, 7, 1))).toBe(2); // Aug 1 2026
    expect(yearsLicensed(new Date(2026, 11, 6))).toBe(2); // Dec 6 2026
    expect(yearsLicensed(new Date(2027, 7, 1))).toBe(3); // Aug 1 2027
  });

  it("yearsInvesting ticks up each May 1", () => {
    expect(yearsInvesting(new Date(2026, 3, 30))).toBe(3); // Apr 30 2026
    expect(yearsInvesting(new Date(2026, 4, 1))).toBe(4); // May 1 2026
    expect(yearsInvesting(new Date(2026, 11, 6))).toBe(4); // Dec 6 2026
    expect(yearsInvesting(new Date(2027, 4, 1))).toBe(5); // May 1 2027
  });

  it("absoluteUrl joins a path onto the site URL exactly once", () => {
    expect(absoluteUrl("/areas/waukesha-county")).toBe(
      "https://www.lucasmurphyrealestate.com/areas/waukesha-county"
    );
    expect(absoluteUrl("/")).toBe("https://www.lucasmurphyrealestate.com/");
  });
});
