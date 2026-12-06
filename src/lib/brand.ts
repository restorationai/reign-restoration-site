// Brand config — hydrated at scaffold time by build_site.py from
// plan-input.json and the client record. All {{TOKENS}} are replaced
// by the scaffold step; this file should not be hand-edited after that.

export const brand = {
  slug: "reign-restoration",
  displayName: "Reign Restoration",
  shortName: "Reign Restoration",
  legalName: "Reign Restoration",
  // Registered DBA / trade name — filled by rename_site_sync.py the moment
  // the state approves the client's DBA filing (empty until then). When set,
  // the footer carries the "[legal] doing business as [DBA]" line and schema
  // declares it as the business name, so Google/BrightLocal find the new
  // name corroborated on the site before and during the GBP rename.
  dbaName: "",
  // THE BUSINESS NAME every name block prints (Santino 2026-12-06,
  // scripts/site_name_match.py): Google's public name for the main profile,
  // or the full new name once the rename switched the site. Read through
  // src/lib/siteName.ts googleNameOr(). Empty = each block's older field.
  googleName: "Reign Restoration",
  domain: "reign-restoration.com",
  canonicalUrl: "https://reign-restoration.com",
  phone: "(214) 304-0621",
  phoneRaw: "+12143040621",
  hideMobileHeaderCall: false,
  // Sitewide call-tracking number (2026-08-24). When BOTH fields are set,
  // a tiny inline script in BaseLayout swaps every visible phone mention
  // and tel: link to this number AFTER the page renders. The HTML source,
  // the JSON-LD in schema.ts, and anything crawlers/citation-checkers read
  // keep the canonical NAP number above — humans dial the tracked line,
  // Google sees consistent NAP. Empty = feature off (default at scaffold;
  // filled by the call-tracking provisioning step).
  trackingPhone: "(903) 527-7868",
  trackingPhoneRaw: "+19035277868",
  email: "jerrott@reign-restoration.com",
  hours: "24/7",
  // AVAILABILITY 24/7 (Santino 2026-11-21, scripts/availability.py): calls are
  // answered 24/7 (the AI receptionist), every trade, default true; false only
  // when the client said not to. Separate from the emergency-SERVICE rule
  // (emergency_policy.py, the `hours` gate above). openingHoursSpec = the
  // schema hours (scripts/schema_hours.py): 24/7 when available, else the
  // real Google hours, else none.
  available247: true,
  openingHoursSpec: [{"days": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"], "opens": "00:00", "closes": "23:59"}] as { days: string[]; opens: string; closes: string }[],
  foundedYear: "",
  primaryCity: "Royse City",
  primaryState: "TX",
  // SERVICE REGION (Santino 2026-11-19): multi-metro clients name the region
  // on every region-wide surface (see src/lib/region.ts); city pages and the
  // address/NAP keep the city. Empty = one-metro client, city wording.
  serviceRegion: "Royse City, TX & Greater Dallas",
  serviceRegionDetail: "Rockwall, Greenville, McKinney, Plano, Garland, Mesquite, Terrell, Wylie, Farmersville",
  // primaryCity/primaryState = the #1 MARKETING city (headlines, coverage
  // copy). addressCity/addressState = where the business PHYSICALLY is.
  // They are usually the same and often diverge (DISS: Farrell PA office,
  // Youngstown OH target) — only the address pair may go in a PostalAddress.
  addressCity: "Royse City",
  addressState: "TX",
  streetAddress: "6691 TX- 276 STE C",
  postalCode: "75189",
  lat: "32.9761045",
  lng: "-96.331334",
  placeId: "ChIJXzVQsb7lS4YR7G33273qh8c",
  googleCid: "",
  imagesBase: "https://images.reign-restoration.com",
  googleMapsApiKey: "",
  // Analytics — set post-scaffold (scripts/analytics_set.py / create_ga4.py); no-op if empty
  ga4MeasurementId: "G-NBFCYGQXJY",
  clarityProjectId: "zmcipnh7x0",
  logoUrl: "/images/logo.png",
  licenseNumbers: ["MRC2276"] as string[],
  licenseAuthority: "",
  // State license-verification page — the footer links the license number here.
  licenseLookupUrl: "https://www.tdlr.texas.gov/LicenseSearch/",
  licenseType: "",
  // Operator-confirmed "licensed & insured" attestation from plan-input.json —
  // lets the TrustStrip show the badge before a license number is on file.
  licensedInsuredAttested: false as boolean,
  certifications: ["IICRC WRT (Water)", "IICRC Certified Firm", "IICRC AMRT (Mold)", "IICRC FSRT (Fire & Smoke)"] as string[],
  trustBadges: ["IICRC Certified Firm", "Licensed & Insured", "24/7 Emergency Service", "Locally Owned & Operated"] as string[],
  jobPhotos: ["https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1785771354136/job-photos/posted/gbp-AF1QipOoUHUGZIpk_WYT19QcRJKurlO2OtQjq7ypcz67.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1785771354136/job-photos/posted/gbp-AF1QipN2zDY6yp9c8X_a6Y8wWB7UoGI44AzVoPJErWmj.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1785771354136/job-photos/posted/gbp-AF1QipM_RfouGkvIPOzCu2jMNk0oAhbUoYMpUV0QGQGO.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1785771354136/job-photos/posted/r1794522791_gbp-AF1QipPJpRTdGVbq_3Kr875fpoM-e2o7LmjI9OQsW63r.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1785771354136/job-photos/posted/gbp-AF1QipMGRYi4v1_xnuh2DFsqZiwHJ3bQe1D2mqTdq3an.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1785771354136/job-photos/posted/gbp-AF1QipMsU1LwJYMUQ_QJjldDGV75UNJ0HQ1Yr2eqvRdO.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1785771354136/job-photos/posted/r1793654030_gbp-AF1QipNgUnqMXDr8_KBkblFbAMXVwwAgGzjqSDfdsONz.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1785771354136/job-photos/posted/r1793051877_gbp-AF1QipNo8cMVjMs6lL-vbA5E2oJL1_OMv8xNQewyzWq0.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1785771354136/job-photos/posted/r1792612491_gbp-AF1QipMjxzzM-CQCsCHp8v3CIAPnVhGLO_G0hzy6_nFZ.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1785771354136/job-photos/posted/r1792445755_gbp-AF1QipMoQ35HRvw_aWP1nC5AuQvSR5lIL_BVVT3fb5o7.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1785771354136/job-photos/posted/r1795043264_gbp-AF1QipMqdVHBNs63pQWJr3ok9-orUYx0ZgAOwNdknp5G.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1785771354136/job-photos/posted/r1792008827_gbp-AF1QipOYaLJ5kua9IJwVtwERxXE6mIqSRei6ypGeNExI.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1785771354136/job-photos/posted/r1794877696_gbp-AF1QipN0jZUMnxeBR7Xw-md2ZvOhv1gjiUk_iPZPA70B.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1785771354136/job-photos/posted/r1794270101_gbp-AF1QipOcyhQkX52vbw0IxY6Vbxxjrp4mAM5y9DDqRkp6.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1785771354136/job-photos/posted/r1787762666_gbp-AF1QipORXl_FBYlIt48etejMiE5c0_JoV_TCIl2V5txU.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1785771354136/job-photos/posted/r1791847714_gbp-AF1QipOGG2v9Ms8nvcg485kk4tzr13qL1wkeEEHhPy55.jpg"] as string[],
  sameAsUrls: ["https://www.facebook.com/61591068899558/", "https://maps.google.com/maps?cid=14377718436563742188", "https://www.bing.com/maps?ss=ypid.YN8BC576B5532C1A42", "https://homeguide.com/tx/rockwall/water-damage-restoration/reign-restoration-tZsy5e6u9"] as string[],
  credentials: [{"name": "Contractor License", "kind": "license", "number": "MRC2276", "state": "TX", "url": "https://www.tdlr.texas.gov/LicenseSearch/", "holder": "company"}, {"name": "IICRC WRT (Water)", "kind": "certification", "authority": "IICRC", "holder": "technicians", "course": "WRT"}, {"name": "IICRC Certified Firm", "kind": "certification", "authority": "IICRC", "holder": "company"}, {"name": "IICRC AMRT (Mold)", "kind": "certification", "authority": "IICRC", "holder": "technicians", "course": "AMRT"}, {"name": "IICRC FSRT (Fire & Smoke)", "kind": "certification", "authority": "IICRC", "holder": "technicians", "course": "FSRT"}] as { name: string; kind: string; number?: string; authority?: string; url?: string; since?: string; state?: string; holder?: string; course?: string }[],
  credentialsLine: [{"text": "Licensed in TX (#MRC2276)"}, {"text": "IICRC-certified technicians (WRT, AMRT, FSRT)"}, {"text": "IICRC Certified Firm"}] as { text: string; url?: string }[],
  // GBP rating fields — synced from the live Google Business Profile by
  // scripts/sync_brand_reviews.py; never hand-edited (real ratings only).
  gbpRatingValue: "5.0",
  gbpReviewCount: "26",
  gbpReviews: [
    { author: "Walter", rating: 5, text: "Jerrott was very attentive to our needs during the 10 months that it took to rebuild after major water damage to our home. His subs were good and he actively supervised their work. We'd recommend Reign without any reservations to anyone.", when: "February 2026" },
    { author: "Laura", rating: 5, text: "Efficient, great quality of craftsmanship, exceeded expectations when time to complete work. One of the most sincere, honest and timely communicator!!! Just outstanding all around.", when: "January 2026" },
    { author: "Jasmine", rating: 5, text: "I couldn’t be happier with the results. Very professional, incredibly knowledgeable, and the craftsmanship exceeded my expectations. It’s rare to find this level of quality and care these days. Highly recommended!", when: "January 2026" },
    { author: "Michael", rating: 5, text: "Exceptional experience from start to finish. The level of professionalism was outstanding, communication was clear, and their knowledge really showed at every step. The craftsmanship was top-notch, with great attention to detail. Highly recommend to anyone looking for quality work done right.", when: "January 2026" },
    { author: "Libba", rating: 5, text: "Jerrot Gray was a delight to work with as our contractor. He is a man of integrity. Anytime we called or texted with a question he would get back to us immediately. We highly recommend him.", when: "January 2026" },
    { author: "Marlin", rating: 5, text: "I can’t say enough good things about Reign Restoration. Every project they have worked on has been completed with outstanding quality. They are professional, reliable, and take pride in their work. Communication is always clear, and they go the extra mile to make sure everything is done right the…", when: "August 2025" },
  ] as { author: string; rating: number; text: string; when: string }[],
  tagline: "24/7 restoration services in Royse City, TX.",
  ctaLabel: "24/7 Emergency Line",
  // Vertical trade-identity copy — resolved at scaffold time from
  // templates/{vertical}/vertical-tokens.json (see scripts/verticals.py).
  // Components must use these instead of hardcoding a trade phrase.
  // vertical gates layout too: restoration is call-first, so the homepage
  // hero renders NO estimate form there (Santino 2026-09-11).
  vertical: "restoration",
  tradeNoun: "restoration",
  specialistPhrase: "Damage Restoration Specialists",
  announcementSuffix: "24/7 Emergency Response",
  homeAboutBlurb: "Reign Restoration serves Royse City and the surrounding TX area with professional damage restoration for homes and businesses. From the first emergency call to the final walkthrough, our team manages the entire recovery, and we answer the phone 24/7, so help is on the way the moment something goes wrong.",
} as const;

export const entityId = `${brand.canonicalUrl}/#identity`;
