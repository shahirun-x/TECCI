/**
 * AVAILABLE SPACES — Direct listings data
 *
 * To add a new listing:
 *   1. Add a new object to the AVAILABLE_SPACES array
 *   2. Set isActive: true
 *   3. Commit and push — Vercel auto-deploys in ~30 seconds
 *
 * To remove/hide a listing:
 *   1. Change isActive to false (soft-hide, keeps historical record)
 *   OR delete the entry entirely (hard-remove)
 *
 * Photos: place image files in public/images/spaces/ and reference like:
 *   photos: ["/images/spaces/block-a-7-1.jpg"]
 */

export type AvailableSpace = {
  id: string;
  block: "Block A" | "Block B";
  floor: string; // e.g. "7th Floor", "Ground Floor"
  size: string; // e.g. "35,000 sq.ft" — always include unit
  condition?: "Warm Shell" | "Bare Shell" | "Furnished" | "Fitted Out";
  availability: "Immediate" | "Coming Soon";
  availabilityDate?: string; // e.g. "Q1 2027" — only if not Immediate
  ownerCompany?: string; // optional — listing-level only, shown above the contact name
  ownerName: string;
  ownerPhone?: string; // optional — call button renders only when present
  ownerEmail?: string;
  description?: string; // optional short highlight
  photos?: string[]; // optional array of image paths, e.g. ["/images/spaces/a-7-1.jpg"]
  isActive: boolean; // true = show on site, false = hide
  postedDate: string; // ISO format YYYY-MM-DD for sorting
};

export const AVAILABLE_SPACES: AvailableSpace[] = [
  {
    id: "block-a-8th-floor",
    block: "Block A",
    floor: "8th Floor",
    size: "17,500 sq.ft",
    availability: "Immediate",
    ownerCompany: "Shapoorji Pallonji Group",
    ownerName: "Mr. Shabbir",
    ownerPhone: "+91 99406 78652",
    ownerEmail: "lukman@lukman.in",
    description: "Office space on the 8th floor of Block A. Contact the owner directly for viewings and lease terms.",
    isActive: true,
    postedDate: "2026-11-27",
  },
];

// Helper to get only active listings, sorted by most recent
export const getActiveListings = () =>
  AVAILABLE_SPACES.filter((space) => space.isActive).sort(
    (a, b) => new Date(b.postedDate).getTime() - new Date(a.postedDate).getTime()
  );
