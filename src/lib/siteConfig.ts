export const siteConfig = {
  url: "https://www.lucasmurphyrealestate.com",
  name: "Lucas Murphy Real Estate",
  agent: {
    name: "Lucas Murphy",
    jobTitle: "Realtor",
    description:
      "Lucas Murphy is a licensed Realtor with eXp Realty, helping home buyers, sellers, and investors across Milwaukee, Waukesha, Ozaukee, and Washington counties in metro Milwaukee, Wisconsin.",
    knowsAbout: [
      "Residential real estate",
      "First-time home buying",
      "House hacking",
      "Real estate investing",
      "Relocation to Milwaukee",
      "Home selling",
      "Metro Milwaukee housing market",
    ] as const,
  },
  // The brokerage of record. Feeds the JSON-LD Organization node, worksFor, publisher,
  // author and jobTitle across every prerendered route — so this one string is what
  // Google and the AI answer engines cite as the firm Lucas is licensed under.
  // Left the team name behind 2026-07-17; broker confirmed 2026-08-07 that an
  // advertising name may not contain "Real Estate" or "Realty".
  brokerage: "eXp Realty",
  locality: "Milwaukee",
  region: "WI",
  phone: "(414) 458-1952",
  phoneE164: "+14144581952",
  email: "lucas.murphy@exprealty.com",
  calendly: "https://calendly.com/lucasmurphyrei",
  social: {
    facebook: "https://www.facebook.com/LucasMurphyRealtor",
    youtube: "https://www.youtube.com/@LucasMurphy-LivingInMilwaukee/featured",
    google: "https://maps.app.goo.gl/fRXnkYuqMmkL4GH87",
    exp: "https://lucasmurphy.exprealty.com",
  },
  counties: ["Milwaukee", "Waukesha", "Ozaukee", "Washington"] as const,
  defaultOgImage: "/og-image.png",
  // Wisconsin license issued 2024-08-01. "Years as a licensed agent" is derived from this
  // (see yearsLicensed), so it ticks up every August on its own. Never hardcode the count.
  licensedSince: "2024-08-01",
  // First investment property (the 3463 N 98th St duplex) closed May 2022; the exact day is
  // not on record (Murphy Rental OS), so the count ticks up on May 1 each year (yearsInvesting).
  investingSince: "2022-05-01",
  // Lifetime closed volume, ALL sides incl. outbound referrals, rounded DOWN for display.
  // Source of truth: Realtor OS Commissions sheet, tab "Commissions Calculator + Cap",
  // "Closed Transactions" block. The sheet's "Total Volume Closed" row EXCLUDES referrals,
  // so display = that row + the Referral rows' Closed Price.
  // As of 2026-12-06: $3,555,750 (9 sides, incl. Lucas's self-represented MacArthur Rd
  // purchase) + $1,155,000 referrals = $4,710,750. Rental duplex (2022, pre-license) excluded.
  // Update from the sheet, never by estimate.
  closedVolumeDisplay: "$4.7M+",
} as const;

/** Whole years from an ISO date to `now`, incrementing on each anniversary. */
function yearsSince(iso: string, now: Date): number {
  const [y, m, d] = iso.split("-").map(Number);
  let years = now.getFullYear() - y;
  if (now.getMonth() + 1 < m || (now.getMonth() + 1 === m && now.getDate() < d)) years -= 1;
  return Math.max(years, 0);
}

/** Whole years licensed as of `now`. Increments on each Aug 1 anniversary of licensedSince. */
export function yearsLicensed(now: Date = new Date()): number {
  return yearsSince(siteConfig.licensedSince, now);
}

/** Whole years investing as of `now`. Increments each May 1 (duplex closed May 2022). */
export function yearsInvesting(now: Date = new Date()): number {
  return yearsSince(siteConfig.investingSince, now);
}

/** All known profile URLs, used as schema.org `sameAs` for entity disambiguation. */
export const sameAsProfiles: string[] = Object.values(siteConfig.social);

/** Join a root-relative path onto the site URL without doubling the slash. */
export function absoluteUrl(path: string): string {
  if (!path.startsWith("/")) path = `/${path}`;
  return `${siteConfig.url}${path}`;
}
